<template>
  <div class="pagination-controls">
    <IconButton
      icon="pi pi-angle-double-left"
      label="Первая страница"
      :disabled="isFirst"
      @click="goTo(1)"
    />
    <IconButton
      icon="pi pi-angle-left"
      label="Предыдущая страница"
      :disabled="isFirst"
      @click="goTo(currentPage - 1)"
    />

    <span class="pagination-controls__page">{{ currentPage }} / {{ pageCount }}</span>

    <IconButton
      icon="pi pi-angle-right"
      label="Следующая страница"
      :disabled="isLast"
      @click="goTo(currentPage + 1)"
    />
    <IconButton
      icon="pi pi-angle-double-right"
      label="Последняя страница"
      :disabled="isLast"
      @click="goTo(pageCount)"
    />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import IconButton from './IconButton.vue'

const props = defineProps<{
  /** Смещение первой строки текущей страницы. */
  first: number
  /** Количество строк на странице. */
  rows: number
  /** Всего записей. */
  totalRecords: number
}>()

const emit = defineEmits<{
  page: [first: number]
}>()

const pageCount = computed(() =>
  Math.max(1, Math.ceil(props.totalRecords / props.rows)),
)
const currentPage = computed(() => Math.floor(props.first / props.rows) + 1)
const isFirst = computed(() => props.first <= 0)
const isLast = computed(
  () => props.first + props.rows >= props.totalRecords,
)

function goTo(page: number): void {
  const target = Math.min(Math.max(page, 1), pageCount.value)
  const first = (target - 1) * props.rows

  if (first !== props.first) emit('page', first)
}
</script>

<style scoped lang="scss">
.pagination-controls {
  display: flex;
  align-items: center;
  gap: 0.25rem;
}

.pagination-controls :deep(.icon-button.p-button) {
  width: var(--app-control-height);
  min-width: var(--app-control-height);
  height: var(--app-control-height);
  min-height: var(--app-control-height);
}

.pagination-controls :deep(.p-button .p-button-icon) {
  font-size: 24px;
}

@media (max-width: 768px) {
  .pagination-controls :deep(.icon-button.p-button) {
    width: var(--app-control-height);
    min-width: var(--app-control-height);
    height: var(--app-control-height);
    min-height: var(--app-control-height);
  }

}

.pagination-controls__page {
  min-width: 3rem;
  color: var(--color-text-02);
  font-size: 0.8rem;
  font-variant-numeric: tabular-nums;
  text-align: center;
}
</style>
