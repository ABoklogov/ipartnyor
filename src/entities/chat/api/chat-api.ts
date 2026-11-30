import { API_ENDPOINTS, apiClient } from '@/shared/api'
import type { ChatRequest, ChatResponse } from '../model/types'

export async function chatRequest(payload: ChatRequest): Promise<ChatResponse> {
  const { data } = await apiClient.post<ChatResponse>(API_ENDPOINTS.chat.ask, payload)
  return data
}
