import type { ChatResponse } from '@/entities/chat'

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  text: string
  createdAt: Date
  /** Полный ответ RAG — нужен для блока источников и сохранения в файл. */
  response?: ChatResponse
}
