<template>
  <div class="chat-window">
    <IconButton
      class="chat-window__fullscreen"
      :icon="fullscreen ? 'pi pi-compress' : 'pi pi-expand'"
      :label="fullscreen ? 'Свернуть диалог' : 'Развернуть диалог'"
      @click="emit('toggleFullscreen')"
    />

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
import { EmptyState, IconButton, LoadingSpinner } from '@/shared/ui'
import type { ChatMessage } from '../model/types'
import ChatMessageView from './ChatMessage.vue'

const props = withDefaults(
  defineProps<{
    messages: ChatMessage[]
    isPending: boolean
    fullscreen?: boolean
  }>(),
  {
    fullscreen: false,
  },
)

const emit = defineEmits<{
  toggleFullscreen: []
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
  position: relative;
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

.chat-window__fullscreen {
  position: absolute;
  top: 1rem;
  right: 1rem;
  z-index: 2;
  display: inline-flex;
}

.chat-window__scroll {
  display: flex;
  flex: 1;
  flex-direction: column;
  min-height: 0;
  /* Место под плавающую кнопку разворачивания. */
  padding: 2.75rem 1rem 0;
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
