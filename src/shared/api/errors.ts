import { isAxiosError } from 'axios'

/** Человеческое сообщение об ошибке API: сначала `detail`, потом коды/сеть. */
export function getApiErrorMessage(
  error: unknown,
  fallback = 'Не удалось выполнить запрос. Попробуйте позже.',
): string {
  if (!isAxiosError(error)) return fallback

  const detail = (error.response?.data as { detail?: unknown } | undefined)?.detail
  if (typeof detail === 'string' && detail.trim()) return detail

  if (error.code === 'ECONNABORTED' || error.code === 'ETIMEDOUT') {
    return 'Сервер не ответил вовремя. Попробуйте позже.'
  }

  const status = error.response?.status

  if (status === 401) return 'Требуется авторизация. Войдите снова.'
  if (status === 403) return 'Доступ ограничен. Проверьте условия доступа.'
  if (status === 404) return 'Сервис не найден.'
  if (status && status >= 500) return 'Сервер недоступен. Попробуйте позже.'

  return fallback
}
