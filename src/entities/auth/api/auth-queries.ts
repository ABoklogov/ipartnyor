import { queryOptions } from '@tanstack/vue-query'
import { meRequest } from './auth-api'
import type { AuthUser } from '../types'

export const authKeys = {
  all: ['auth'] as const,
  me: ['auth', 'me'] as const,
}

/** Текущий пользователь из `GET /api/me`; кэш общий с мутациями входа/регистрации. */
export function meQueryOptions() {
  return queryOptions<AuthUser>({
    queryKey: authKeys.me,
    queryFn: meRequest,
    staleTime: 30_000,
    retry: false,
  })
}
