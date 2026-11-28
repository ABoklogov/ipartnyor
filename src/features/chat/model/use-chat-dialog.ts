import { computed, ref } from 'vue'
import { useToast } from 'primevue/usetoast'
import { useAuthStore } from '@/entities/auth'
import type { ChatResponse } from '@/entities/chat'
import { getApiErrorMessage } from '@/shared/api'
import { downloadTextFile } from '@/shared/lib'
import { serializeDialog } from './serialize-dialog'
import type { ChatMessage } from './types'
import { useChatMutation } from './use-chat'

function createId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID()
  }

  return `${Date.now()}-${Math.random().toString(16).slice(2)}`
}

/** Показываем улучшенный ответ, если он непустой, иначе сырой. */
function pickAnswer(response: ChatResponse): string {
  const improved = response.improved_answer?.trim()
  if (improved) return improved

  return response.answer?.trim() || 'Ответ пуст.'
}

/** Состояние и действия одного диалога: отправка, сохранение в txt, сброс. */
export function useChatDialog() {
  const toast = useToast()
  const auth = useAuthStore()
  const { mutateAsync: ask, isPending } = useChatMutation()

  const messages = ref<ChatMessage[]>([])

  const canSave = computed(
    () => !isPending.value && messages.value.some((message) => message.role === 'assistant'),
  )

  function reset(): void {
    messages.value = []
  }

  function save(): void {
    if (!canSave.value) return

    const { fileName, content } = serializeDialog(messages.value, {
      userEmail: auth.state.user?.email,
    })

    downloadTextFile(fileName, content)

    toast.add({
      severity: 'success',
      summary: 'Диалог сохранён',
      detail: `Файл ${fileName} скачан.`,
      life: 4000,
    })
  }

  async function send(text: string): Promise<void> {
    const question = text.trim()
    if (!question || isPending.value) return

    messages.value.push({ id: createId(), role: 'user', text: question, createdAt: new Date() })

    try {
      // thread_id пока не используем: бэкенд не возвращает его в ответе.
      const response = await ask({ query: question, thread_id: null })
      messages.value.push({
        id: createId(),
        role: 'assistant',
        text: pickAnswer(response),
        createdAt: new Date(),
        response,
      })
    } catch (error) {
      toast.add({
        severity: 'error',
        summary: 'Не удалось получить ответ',
        detail: getApiErrorMessage(error),
        life: 6000,
      })
    }
  }

  return { messages, isPending, canSave, send, save, reset }
}
