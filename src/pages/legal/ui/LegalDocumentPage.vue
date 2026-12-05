<template>
  <LegalShell>
    <div
      v-if="isLoading"
      class="legal-document__state legal-document__state--loading"
    >
      <LoadingSpinner label="Загружаем документ" />
    </div>

    <div
      v-else-if="isError || !document"
      class="legal-document__state"
    >
      <p>Не удалось загрузить документ.</p>
      <Button
        class="legal-document__retry"
        label="Повторить"
        severity="secondary"
        outlined
        @click="refetch()"
      />
    </div>

    <article
      v-else
      class="legal-document"
    >
      <p class="legal-document__eyebrow">
        Правовая информация
      </p>
      <h1 class="legal-document__title">
        {{ document.title }}
      </h1>
      <p class="legal-document__meta">
        Версия {{ document.version }}
        <span aria-hidden="true">·</span>
        Обновлено {{ formatDate(document.updatedAt) }}
      </p>
      <MarkdownText
        class="legal-document__content"
        :text="content"
      />
    </article>
  </LegalShell>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useQuery } from '@tanstack/vue-query'
import Button from 'primevue/button'
import { legalDocumentQueryOptions } from '@/entities/legal'
import { LoadingSpinner, MarkdownText } from '@/shared/ui'
import LegalShell from './LegalShell.vue'

const props = defineProps<{
  documentId: string
}>()

const { data: document, isLoading, isError, refetch } = useQuery(
  legalDocumentQueryOptions(props.documentId),
)

/** Заголовок документа выводим отдельно, чтобы не дублировать H1 из markdown. */
const content = computed(() => document.value?.content.replace(/^#\s+.+\n+/, '') ?? '')

function formatDate(value: string): string {
  return new Intl.DateTimeFormat('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(value))
}
</script>

<style scoped lang="scss">
@use '@/shared/styles/button' as button;

.legal-document {
  &__eyebrow {
    margin: 0 0 0.4rem;
    color: var(--color-text-03);
    font-size: 0.8rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }

  &__title {
    margin: 0;
    font-size: clamp(1.5rem, 3vw, 2rem);
    font-weight: 600;
    line-height: 1.2;
  }

  &__meta {
    margin: 0.6rem 0 1.75rem;
    color: var(--color-text-03);
    font-size: 0.9rem;
  }

  &__content {
    padding: 1.25rem;
    background: var(--color-base-02);
    border: 1px solid var(--color-base-03);
    border-radius: 0.75rem;
  }

  &__state {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 1rem;
    color: var(--color-text-02);
  }

  &__state--loading {
    align-items: center;
    justify-content: center;
    min-height: 50vh;
  }

  &__retry {
    @include button.outlined-white;
  }
}
</style>
