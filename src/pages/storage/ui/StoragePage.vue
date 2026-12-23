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
          class="storage-page__refresh app-button--with-icon"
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

        <template v-else>
          <StorageGroup
            v-for="group in groups"
            :key="group.category"
            :title="group.title"
            :samples="group.items"
          />
        </template>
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
import StorageGroup from './StorageGroup.vue'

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
  &__retry {
    @include button.outlined-white;
  }

  &__refresh {
    min-width: 8.42rem;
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
}
</style>
