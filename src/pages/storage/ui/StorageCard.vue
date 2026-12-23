<template>
  <article class="storage-page__card">
    <div class="storage-page__card-head">
      <span class="storage-page__icon">
        <i
          class="pi pi-file-pdf"
          aria-hidden="true"
        />
      </span>
      <div class="storage-page__card-copy">
        <h3 class="storage-page__card-title">
          {{ sample.title }}
        </h3>
        <p class="storage-page__card-description">
          {{ sample.description }}
        </p>
      </div>
    </div>

    <p class="storage-page__meta">
      <span>{{ sample.filename }}</span>
      <span>{{ formatSize(sample.size) }}</span>
      <span>от {{ formatDate(sample.updatedAt) }}</span>
    </p>

    <div class="storage-page__card-footer">
      <span
        v-if="sample.watermarked"
        class="storage-page__badge"
      >
        ОБРАЗЕЦ
      </span>
      <Button
        as="a"
        class="storage-page__download"
        :href="sample.downloadUrl"
        :aria-label="`Скачать ${sample.title}`"
        label="Скачать"
        icon="pi pi-download"
        severity="secondary"
        outlined
      />
    </div>
  </article>
</template>

<script setup lang="ts">
import Button from 'primevue/button'
import type { Sample } from '@/entities/sample'

defineProps<{
  sample: Sample
}>()

const sizeFormatter = new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 1 })

function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} Б`
  if (bytes < 1024 * 1024) return `${sizeFormatter.format(bytes / 1024)} КБ`
  return `${sizeFormatter.format(bytes / (1024 * 1024))} МБ`
}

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

.storage-page__card {
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: 1rem;
  background: var(--color-base-02);
  border: 1px solid var(--color-base-03);
  border-radius: 0.75rem;
}

.storage-page__card-head {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
}

.storage-page__icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 2.35rem;
  height: 2.35rem;
  color: var(--color-primary);
  background: var(--color-base-03);
  border-radius: 0.6rem;
  font-size: 1.25rem;
}

.storage-page__card-copy {
  min-width: 0;
}

.storage-page__card-title {
  margin: 0;
  color: var(--color-text-01);
  font-size: 0.95rem;
  font-weight: 600;
  line-height: 1.3;
  overflow-wrap: anywhere;
}

.storage-page__card-description {
  margin: 0.25rem 0 0;
  color: var(--color-text-02);
  font-size: 0.85rem;
  line-height: 1.4;
}

.storage-page__meta {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem 0.75rem;
  margin: 0;
  color: var(--color-text-03);
  font-size: 0.78rem;

  span + span::before {
    margin-right: 0.75rem;
    content: '·';
  }
}

.storage-page__card-footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  margin-top: auto;
}

.storage-page__badge {
  color: var(--color-warning-text);
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.06em;
}

.storage-page__download {
  @include button.outlined-white;
}

@media (max-width: 768px) {
  .storage-page__download {
    flex: 1;
  }
}
</style>
