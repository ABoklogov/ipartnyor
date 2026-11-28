import { useRouter } from 'vue-router'
import { ROUTE_LOGIN } from '@/shared/config'
import { startGlobalLoading, stopGlobalLoading } from '@/shared/lib'
import { useSignOutMutation } from './auth'

/**
 * Выход с глобальным оверлеем: чистит сессию и уводит на /login,
 * а блокировку интерфейса снимает в любом случае.
 */
export function useLogout() {
  const router = useRouter()
  const { mutateAsync: signOut } = useSignOutMutation()

  return async function logout(): Promise<void> {
    startGlobalLoading()

    try {
      try {
        await signOut()
      } catch {
        // Локальное состояние уже очищено в onSettled, поэтому просто уводим на /login.
      }

      await router.push({ name: ROUTE_LOGIN })
    } finally {
      stopGlobalLoading()
    }
  }
}
