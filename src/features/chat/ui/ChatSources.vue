<template>
  <details
    v-if="documents.length || chunks.length || relevanceReason"
    class="chat-sources"
  >
    <summary class="chat-sources__summary">
      Источники<span v-if="documents.length"> · {{ documents.length }}</span>
    </summary>

    <div class="chat-sources__body">
      <ol
        v-if="documents.length"
        class="chat-sources__list"
      >
        <li
          v-for="document in documents"
          :key="`${document.project_name}-${document.file_name}`"
          class="chat-sources__item"
        >
          <span class="chat-sources__name">{{ document.file_name }}</span>
          <span class="chat-sources__meta">
            {{ document.project_name }} · {{ formatScore(document.score) }}
          </span>
        </li>
      </ol>

      <div
        v-if="chunks.length"
        class="chat-sources__chunks"
      >
        <p class="chat-sources__label">
          Фрагменты
        </p>
        <p
          v-for="chunk in chunks"
          :key="chunk.chunk_index"
          class="chat-sources__chunk"
        >
          {{ chunk.text }}
        </p>
      </div>

      <p
        v-if="relevanceReason"
        class="chat-sources__reason"
      >
        {{ relevanceReason }}
      </p>
    </div>
  </details>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { ChatResponse } from '@/entities/chat'

const props = defineProps<{
  response: ChatResponse
}>()

const documents = computed(() => props.response.documents.slice(0, 5))
const chunks = computed(() => props.response.chunks.slice(0, 5))
const relevanceReason = computed(() => props.response.relevance?.reason ?? '')

function formatScore(score: number): string {
  return score.toFixed(3)
}
</script>

<style scoped lang="scss">
.chat-sources {
  max-width: 100%;
  font-size: 0.82rem;
  color: var(--color-text-02);

  &__summary {
    color: var(--color-text-02);
    cursor: pointer;
    user-select: none;
    transition: color 0.2s;

    &:hover {
      color: var(--color-text-01);
    }
  }

  &__body {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
    margin-top: 0.6rem;
    padding: 0.75rem 0.9rem;
    background: var(--color-base-02);
    border: 1px solid var(--color-base-03);
    border-radius: 0.6rem;
  }

  &__list {
    margin: 0;
    padding-left: 1.1rem;
  }

  &__item {
    margin: 0.25rem 0;
  }

  &__name {
    color: var(--color-text-01);
    overflow-wrap: anywhere;
  }

  &__meta {
    margin-left: 0.35rem;
    color: var(--color-text-03);
    white-space: nowrap;
  }

  &__label {
    margin: 0 0 0.35rem;
    color: var(--color-text-02);
    font-weight: 600;
  }

  &__chunk {
    display: -webkit-box;
    margin: 0.25rem 0;
    overflow: hidden;
    color: var(--color-text-02);
    overflow-wrap: anywhere;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 3;
  }

  &__reason {
    margin: 0;
    color: var(--color-text-03);
    font-style: italic;
  }
}
</style>
