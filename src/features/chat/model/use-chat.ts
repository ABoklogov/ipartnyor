import { useMutation } from '@tanstack/vue-query'
import { chatRequest } from '@/entities/chat'

export function useChatMutation() {
  return useMutation({
    mutationFn: chatRequest,
  })
}
