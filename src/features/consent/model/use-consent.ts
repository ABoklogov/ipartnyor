import { useMutation, useQueryClient } from '@tanstack/vue-query'
import {
  acceptConsentRequest,
  legalKeys,
  withdrawConsentRequest,
} from '@/entities/legal'

export function useAcceptConsentMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: acceptConsentRequest,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: legalKeys.consent }),
  })
}

export function useWithdrawConsentMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: withdrawConsentRequest,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: legalKeys.consent }),
  })
}
