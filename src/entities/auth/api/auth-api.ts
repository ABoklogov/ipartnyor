import { isAxiosError } from 'axios'
import { API_ENDPOINTS, apiClient } from '@/shared/api'
import type {
  AuthResponse,
  AuthUser,
  DemoLoginPayload,
  LoginPayload,
  RegisterPayload,
  TrialPayload,
  TrialResponse,
} from '../types'

/**
 * Ошибка запроса авторизации: `status` нужен формам, чтобы разложить
 * 401/409 по полям, а остальное показать общим сообщением.
 */
export class AuthApiError extends Error {
  readonly status: number | undefined

  constructor(message: string, status?: number) {
    super(message)
    this.name = 'AuthApiError'
    this.status = status
  }
}

const DEFAULT_MESSAGES: Record<number, string> = {
  400: 'Проверьте введённые данные.',
  401: 'Неверная почта или пароль.',
  403: 'Доступ ограничен. Проверьте подтверждение почты или срок доступа.',
  409: 'Этот email уже зарегистрирован.',
  422: 'Проверьте правильность введённых данных.',
  500: 'Ошибка на сервере. Попробуйте позже.',
  502: 'Сервер недоступен. Попробуйте позже.',
  503: 'Сервер недоступен. Попробуйте позже.',
  504: 'Сервер не ответил вовремя. Попробуйте позже.',
}

function toAuthApiError(error: unknown): AuthApiError {
  if (error instanceof AuthApiError) return error

  if (isAxiosError(error)) {
    if (error.code === 'ECONNABORTED' || error.code === 'ETIMEDOUT') {
      return new AuthApiError('Сервер не ответил вовремя. Попробуйте позже.')
    }

    const status = error.response?.status
    const detail = (error.response?.data as { detail?: unknown } | undefined)?.detail
    const message =
      typeof detail === 'string' && detail.trim()
        ? detail
        : DEFAULT_MESSAGES[status ?? 0] ?? 'Не удалось выполнить запрос. Попробуйте позже.'

    return new AuthApiError(message, status)
  }

  return new AuthApiError('Не удалось связаться с сервером. Проверьте подключение.')
}

function isAuthUser(value: unknown): value is AuthUser {
  if (typeof value !== 'object' || value === null) return false
  const user = value as Partial<AuthUser>
  return typeof user.id === 'number' && typeof user.email === 'string'
}

/** Защита от SPA-fallback и неожиданных ответов: пускаем дальше только настоящего пользователя. */
function assertUser(value: unknown): AuthUser {
  if (!isAuthUser(value)) {
    throw new AuthApiError('Сервер вернул неожиданный ответ. Попробуйте позже.')
  }
  return value
}

async function sendCredentials(
  path: string,
  payload: LoginPayload | RegisterPayload | DemoLoginPayload,
): Promise<AuthUser> {
  let data: AuthResponse | undefined

  try {
    const response = await apiClient.post<AuthResponse>(path, payload)
    data = response.data
  } catch (error) {
    throw toAuthApiError(error)
  }

  return assertUser(data?.user)
}

export function loginRequest(payload: LoginPayload): Promise<AuthUser> {
  return sendCredentials(API_ENDPOINTS.auth.login, payload)
}

export function registerRequest(payload: RegisterPayload): Promise<AuthUser> {
  return sendCredentials(API_ENDPOINTS.auth.register, payload)
}

/** Вход по коду доступа: сервер ставит ту же cookie, что и обычный вход. */
export function demoLoginRequest(payload: DemoLoginPayload): Promise<AuthUser> {
  return sendCredentials(API_ENDPOINTS.auth.demoLogin, payload)
}

/** Демо-доступ на 24 часа: сервер отправляет письмо со ссылкой `/api/verify`. */
export async function trialRequest(payload: TrialPayload): Promise<TrialResponse> {
  let data: unknown

  try {
    const response = await apiClient.post<TrialResponse>(API_ENDPOINTS.auth.requestTrial, payload)
    data = response.data
  } catch (error) {
    throw toAuthApiError(error)
  }

  if (typeof data !== 'object' || data === null) {
    throw new AuthApiError('Сервер вернул неожиданный ответ. Попробуйте позже.')
  }

  const { status, message } = data as Partial<TrialResponse>

  if (typeof status !== 'string') {
    throw new AuthApiError('Сервер вернул неожиданный ответ. Попробуйте позже.')
  }

  return { status, message: typeof message === 'string' ? message : '' }
}

export async function meRequest(): Promise<AuthUser> {
  let data: unknown

  try {
    const response = await apiClient.get<AuthUser>(API_ENDPOINTS.auth.me, { timeout: 8000 })
    data = response.data
  } catch (error) {
    throw toAuthApiError(error)
  }

  return assertUser(data)
}

export async function logoutRequest(): Promise<void> {
  try {
    await apiClient.post(API_ENDPOINTS.auth.logout)
  } catch (error) {
    throw toAuthApiError(error)
  }
}
