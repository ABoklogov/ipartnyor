<template>
  <PageContainer>
    <div class="storage-page">
      <div class="storage-page__toolbar">
        <div>
          <p class="storage-page__summary">
            PDF-образцы счетов и документов на ремонт с пометкой «ОБРАЗЕЦ».
          </p>
          <p class="storage-page__count">
            Всего образцов: {{ samples.length }}
          </p>
        </div>

        <Button
          class="storage-page__refresh"
          label="Обновить"
          icon="pi pi-refresh"
          severity="secondary"
          outlined
          :loading="isFetching"
          @click="refresh"
        />
      </div>

      <div
        v-if="isLoading"
        class="storage-page__state"
      >
        <LoadingSpinner label="Загружаем образцы" />
      </div>

      <div
        v-else-if="isError && !samples.length"
        class="storage-page__state"
      >
        <EmptyState
          icon="pi pi-exclamation-circle"
          tone="negative"
          title="Не удалось загрузить файлы"
          :description="errorMessage"
        />
        <Button
          class="storage-page__retry"
          label="Повторить"
          severity="secondary"
          outlined
          @click="refresh"
        />
      </div>

      <template v-else>
        <div
          v-if="errorMessage"
          class="storage-page__alert"
          role="alert"
        >
          <i
            class="pi pi-exclamation-circle"
            aria-hidden="true"
          />
          <span>{{ errorMessage }}</span>
          <Button
            class="storage-page__retry storage-page__retry--inline"
            label="Повторить"
            severity="secondary"
            outlined
            @click="refresh"
          />
        </div>

        <EmptyState
          v-if="!samples.length"
          icon="pi pi-folder"
          description="Файлов пока нет"
        />

        <section
          v-for="group in groups"
          v-else
          :key="group.category"
          class="storage-page__group"
        >
          <h2 class="storage-page__group-title">
            {{ group.title }}
            <span>{{ group.items.length }}</span>
          </h2>

          <div class="storage-page__grid">
            <article
              v-for="sample in group.items"
              :key="sample.id"
              class="storage-page__card"
            >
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
          </div>
        </section>
      </template>
    </div>
  </PageContainer>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useQuery } from '@tanstack/vue-query'
import Button from 'primevue/button'
import { samplesQueryOptions, type Sample } from '@/entities/sample'
import { getApiErrorMessage } from '@/shared/api'
import { EmptyState, LoadingSpinner, PageContainer } from '@/shared/ui'

const { data, isLoading, isFetching, isError, error, refetch } = useQuery(samplesQueryOptions())
const samples = computed(() => data.value ?? [])
const errorMessage = computed(() => (error.value ? getApiErrorMessage(error.value) : ''))

interface SampleGroup {
  category: string
  title: string
  items: Sample[]
}

const groups = computed<SampleGroup[]>(() => {
  const result: SampleGroup[] = []

  for (const sample of samples.value) {
    const group = result.find((item) => item.category === sample.category)
    if (group) {
      group.items.push(sample)
    } else {
      result.push({
        category: sample.category,
        title: sample.categoryTitle,
        items: [sample],
      })
    }
  }

  return result
})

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

function refresh(): void {
  void refetch()
}
</script>

<style scoped lang="scss">
@use '@/shared/styles/button' as button;

.storage-page {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  min-height: 0;

  &__toolbar {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-end;
    justify-content: space-between;
    gap: 0.75rem;
  }

  &__summary {
    margin: 0;
    color: var(--color-text-02);
    font-size: 0.9rem;
    line-height: 1.4;
  }

  &__count {
    margin: 0.2rem 0 0;
    color: var(--color-text-03);
    font-size: 0.85rem;
  }

  &__refresh,
  &__retry,
  &__download {
    @include button.outlined-white;
  }

  &__state {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1rem;
    min-height: 50vh;
    justify-content: center;
    text-align: center;

    .empty-state {
      min-height: 0;
    }
  }

  &__alert {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.6rem 1rem;
    color: var(--color-negative-text);
    background: rgb(249 112 102 / 10%);
    border: 1px solid rgb(249 112 102 / 35%);
    border-radius: 0.75rem;
    font-size: 0.9rem;

    span {
      flex: 1;
    }
  }

  &__group {
    display: flex;
    flex-direction: column;
    gap: 0.65rem;
  }

  &__group-title {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    margin: 0;
    color: var(--color-text-01);
    font-size: 1rem;
    font-weight: 600;

    span {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-width: 1.35rem;
      height: 1.35rem;
      padding: 0 0.3rem;
      color: var(--color-text-02);
      background: var(--color-base-02);
      border: 1px solid var(--color-base-03);
      border-radius: 50%;
      font-size: 0.75rem;
      font-weight: 500;
    }
  }

  &__grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(20rem, 1fr));
    gap: 0.75rem;
  }

  &__card {
    display: flex;
    flex-direction: column;
    gap: 0.85rem;
    padding: 1rem;
    background: var(--color-base-02);
    border: 1px solid var(--color-base-03);
    border-radius: 0.75rem;
  }

  &__card-head {
    display: flex;
    align-items: flex-start;
    gap: 0.75rem;
  }

  &__icon {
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

  &__card-copy {
    min-width: 0;
  }

  &__card-title {
    margin: 0;
    color: var(--color-text-01);
    font-size: 0.95rem;
    font-weight: 600;
    line-height: 1.3;
    overflow-wrap: anywhere;
  }

  &__card-description {
    margin: 0.25rem 0 0;
    color: var(--color-text-02);
    font-size: 0.85rem;
    line-height: 1.4;
  }

  &__meta {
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

  &__card-footer {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 0.5rem;
    margin-top: auto;
  }

  &__badge {
    color: var(--color-warning-text);
    font-size: 0.72rem;
    font-weight: 600;
    letter-spacing: 0.06em;
  }
}

@media (max-width: 768px) {
  .storage-page {
    &__grid {
      grid-template-columns: 1fr;
    }

    &__download {
      flex: 1;
    }
  }
}
</style>
