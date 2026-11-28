<template>
  <div class="chat-window">
    <div
      ref="scrollRef"
      class="chat-window__scroll"
    >
      <EmptyState
        v-if="!messages.length"
        fill
        icon="pi pi-comments"
        title="Чат по документации"
        description="Задайте вопрос по инструкциям и регламентам — ответ придёт с источниками и фрагментами документов."
      />

      <div
        v-else
        class="chat-window__messages"
      >
        <ChatMessageView
          v-for="message in messages"
          :key="message.id"
          :message="message"
        />

        <div
          v-if="isPending"
          class="chat-window__typing"
        >
          <LoadingSpinner
            size="1.1rem"
            label="Готовлю ответ"
          />
          <span>Готовлю ответ…</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { nextTick, ref, watch } from 'vue'
import { EmptyState, LoadingSpinner } from '@/shared/ui'
import type { ChatMessage } from '../model/types'
import ChatMessageView from './ChatMessage.vue'

const props = defineProps<{
  messages: ChatMessage[]
  isPending: boolean
}>()

const scrollRef = ref<HTMLElement | null>(null)

async function scrollToBottom(): Promise<void> {
  await nextTick()
  const container = scrollRef.value
  if (container) container.scrollTop = container.scrollHeight
}

watch(
  () => [props.messages.length, props.isPending] as const,
  () => {
    void scrollToBottom()
  },
  { flush: 'post' },
)
</script>

<style scoped lang="scss">
.chat-window {
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: 0;
  /* Скролл тянется от верхней до нижней рамки, поэтому паддингов нет. */
  padding: 0;
  overflow: hidden;
  background: var(--color-base-02);
  border: 1px solid var(--color-base-03);
  border-radius: 0.75rem;
}

.chat-window__scroll {
  display: flex;
  flex: 1;
  flex-direction: column;
  min-height: 0;
  padding: 0 1rem;
  overflow-y: auto;
  scrollbar-width: thin;
  scrollbar-color: var(--color-base-03) transparent;

  &::-webkit-scrollbar {
    width: 6px;
  }

  &::-webkit-scrollbar-track {
    background: transparent;
  }

  &::-webkit-scrollbar-thumb {
    background: var(--color-base-03);
    border-radius: 3px;
  }

  &::-webkit-scrollbar-thumb:hover {
    background: var(--color-text-03);
  }
}

.chat-window__messages {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  padding: 0.75rem 0 1rem;
}

.chat-window__typing {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  color: var(--color-text-02);
  font-size: 0.9rem;
}
</style>
