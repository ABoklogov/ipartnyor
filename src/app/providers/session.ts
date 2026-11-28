import { meQueryOptions, useAuthStore, type AuthUser } from '@/entities/auth'
import { queryClient } from './query-client'

/**
 * Восстанавливает сессию по cookie при старте приложения.
 * Результат кладётся в кэш Vue Query (ключ `authKeys.me`) и в Pinia,
 * чтобы guard'ы могли проверить авторизацию синхронно.
 */
export async function restoreSession(): Promise<AuthUser | null> {
  try {
    const user = await queryClient.fetchQuery(meQueryOptions())
    useAuthStore().setUser(user)
    return user
  } catch {
    useAuthStore().clear()
    return null
  }
}
