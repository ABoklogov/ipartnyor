<template>
  <article
    class="chat-message"
    :class="`chat-message--${message.role}`"
  >
    <div class="chat-message__bubble">
      <MarkdownText
        v-if="message.role === 'assistant'"
        :text="message.text"
      />
      <p
        v-else
        class="chat-message__text"
      >
        {{ message.text }}
      </p>
    </div>

    <ChatSources
      v-if="message.response"
      :response="message.response"
    />
  </article>
</template>

<script setup lang="ts">
import { MarkdownText } from '@/shared/ui'
import type { ChatMessage } from '../model/types'
import ChatSources from './ChatSources.vue'

defineProps<{
  message: ChatMessage
}>()
</script>

<style scoped lang="scss">
.chat-message {
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
  max-width: min(52rem, 100%);

  &--user {
    align-self: flex-end;
    width: 100%;
    align-items: flex-end;
  }

  &--assistant {
    align-self: flex-start;
  }

  &__bubble {
    padding: 0.8rem 1rem;
    border-radius: 1rem;
    overflow-wrap: anywhere;
  }

  &--user &__bubble {
    max-width: 80%;
    color: #fff;
    background: var(--color-primary);
    border-radius: 1rem 1rem 0 1rem;
  }

  &--assistant &__bubble {
    width: 100%;
    /* Чуть светлее фона окна, иначе пузырь сливается с ним. */
    background: var(--color-base-05);
    border: 1px solid var(--color-base-03);
    border-radius: 0 1rem 1rem 1rem;
  }

  &__text {
    margin: 0;
    white-space: pre-wrap;
  }
}
</style>
