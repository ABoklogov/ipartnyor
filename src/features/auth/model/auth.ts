import { useMutation, useQueryClient } from '@tanstack/vue-query'
import {
  authKeys,
  demoLoginRequest,
  loginRequest,
  logoutRequest,
  registerRequest,
  trialRequest,
  useAuthStore,
} from '@/entities/auth'
import { useProfileStore } from '@/entities/profile'
import type {
  DemoLoginFormValues,
  LoginFormValues,
  RegisterFormValues,
  TrialFormValues,
} from './schemas'

/**
 * Вход: после успеха синхронизируем Pinia (для guard'ов) и кэш `authKeys.me`,
 * чтобы `GET /api/me` не запрашивался повторно.
 */
export function useSignInMutation() {
  const auth = useAuthStore()
  const profile = useProfileStore()
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (values: LoginFormValues) =>
      loginRequest({ email: values.email, password: values.password }),
    onSuccess: (user) => {
      auth.setUser(user)
      profile.set('', user.email)
      queryClient.setQueryData(authKeys.me, user)
    },
  })
}

export function useSignUpMutation() {
  const auth = useAuthStore()
  const profile = useProfileStore()
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (values: RegisterFormValues) =>
      registerRequest({ email: values.email, password: values.password }),
    onSuccess: (user) => {
      auth.setUser(user)
      profile.set('', user.email)
      queryClient.setQueryData(authKeys.me, user)
    },
  })
}

/** Выход: локальное состояние чистим даже если запрос не удался (cookie мог истечь). */
export function useSignOutMutation() {
  const auth = useAuthStore()
  const profile = useProfileStore()
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: logoutRequest,
    onSettled: () => {
      auth.clear()
      profile.clear()
      queryClient.removeQueries({ queryKey: authKeys.all })
    },
  })
}

/** Демо-доступ на 24 часа: сервер сам отправляет письмо со ссылкой. */
export function useRequestTrialMutation() {
  return useMutation({
    mutationFn: (values: TrialFormValues) => trialRequest({ email: values.email }),
  })
}

/** Вход по коду доступа: как обычный вход, только вместо пароля код. */
export function useDemoLoginMutation() {
  const auth = useAuthStore()
  const profile = useProfileStore()
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (values: DemoLoginFormValues) => demoLoginRequest({ code: values.code }),
    onSuccess: (user) => {
      auth.setUser(user)
      profile.set('', user.email)
      queryClient.setQueryData(authKeys.me, user)
    },
  })
}
