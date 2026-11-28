export interface AuthUser {
  id: number
  email: string
}

export interface AuthState {
  user: AuthUser | null
}

/** Ответ `/api/login` и `/api/register`. */
export interface AuthResponse {
  access_token: string
  user: AuthUser
}

export interface LoginPayload {
  email: string
  password: string
}

export interface RegisterPayload {
  email: string
  password: string
}

export interface TrialPayload {
  email: string
}

/** Ответ `/api/request-trial`: сервер уже отправил письмо со ссылкой. */
export interface TrialResponse {
  status: string
  message: string
}

export interface DemoLoginPayload {
  code: string
}
