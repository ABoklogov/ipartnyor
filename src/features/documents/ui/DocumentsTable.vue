<template>
  <div class="documents-table">
    <div class="documents-table__top">
      <span class="documents-table__total">Всего: {{ documents.length }}</span>
      <PaginationControls
        :first="first"
        :rows="rowsPerPage"
        :total-records="documents.length"
        class="documents-table__pagination"
        @page="onPage"
      />
    </div>

    <DataTable
      :value="pagedDocuments"
      class="documents-table__datatable"
      size="small"
      scrollable
      scroll-height="flex"
      striped-rows
      :loading="loading"
    >
      <Column
        v-for="column in columns"
        :key="column.field"
        :field="column.field"
        :header="column.header"
        :style="{ minWidth: column.minWidth }"
      >
        <template #body="{ data }">
          {{ formatCell(data[column.field]) }}
        </template>
      </Column>

      <template #loading>
        <LoadingSpinner label="Загрузка документов" />
      </template>

      <template #empty>
        <div class="documents-table__empty">
          <EmptyState
            compact
            icon="pi pi-inbox"
            description="Документов пока нет"
          />
        </div>
      </template>
    </DataTable>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import Column from 'primevue/column'
import DataTable from 'primevue/datatable'
import type { RepairRow } from '@/entities/repair'
import { EmptyState, LoadingSpinner, PaginationControls } from '@/shared/ui'

const props = defineProps<{
  documents: RepairRow[]
  loading: boolean
}>()

const HEADERS: Record<string, string> = {
  invoiceNumber: 'Номер счёта',
  contractor: 'Контрагент',
  docTypes: 'Типы документов',
  processedAt: 'Дата обработки',
  wagonNumber: 'Номер вагона',
  packetType: 'Тип пакета',
  documentCount: 'Документов',
  totalPages: 'Всего страниц',
  uniqueDocTypes: 'Уникальных типов',
  createdAt: 'Создано',
  updatedAt: 'Обновлено',
}

const numberFormatter = new Intl.NumberFormat('ru-RU')

const columns = computed(() => {
  const fields = new Set<string>()

  for (const row of props.documents) {
    Object.keys(row).forEach((field) => fields.add(field))
  }

  return [...fields].map((field) => {
    const header = HEADERS[field] ?? field
    return {
      field,
      header,
      minWidth: minWidthFor(header),
    }
  })
})

const rowsPerPage = 10
const first = ref(0)
const pagedDocuments = computed(() =>
  props.documents.slice(first.value, first.value + rowsPerPage),
)

watch(
  () => props.documents.length,
  (length) => {
    if (first.value >= length) first.value = 0
  },
)

function minWidthFor(header: string): string {
  const width = Math.min(Math.max(8, header.length * 0.65 + 3), 22)

  return `${width}rem`
}

function formatCell(value: RepairRow[string]): string {
  if (Array.isArray(value)) {
    return value.length ? value.join(', ') : '—'
  }

  if (typeof value === 'number') {
    return Number.isFinite(value) ? numberFormatter.format(value) : '—'
  }

  return value === null || value === undefined || value === '' ? '—' : String(value)
}

function onPage(firstValue: number): void {
  first.value = firstValue
}
</script>

<style scoped lang="scss">
@use '@/shared/styles/scrollbar' as scrollbar;

.documents-table {
  display: flex;
  flex: 1;
  flex-direction: column;
  min-height: 0;
  overflow: hidden;
  background: var(--color-base-02);
  border: 1px solid var(--color-base-03);
  border-radius: 0.75rem;
}

.documents-table :deep(.p-datatable-table-container) {
  position: relative;
  @include scrollbar.scrollbar;
}

.documents-table__empty {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
  pointer-events: none;
}

.documents-table :deep(.p-datatable-mask) {
  background: rgb(16 15 20 / 75%);
}

.documents-table__top {
  display: flex;
  flex-shrink: 0;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  min-height: 48px;
  height: auto;
  padding: 0.25rem 1rem;
  background: var(--color-base-05);
  border-bottom: 1px solid var(--color-base-03);
}

.documents-table__total {
  color: var(--color-text-02);
  font-size: 1rem;
}

.documents-table__pagination {
  flex-shrink: 0;
  margin-left: auto;
}

.documents-table :deep(.p-datatable-thead > tr > th) {
  height: 48px;
  padding-block: 0;
  white-space: nowrap;
}

.documents-table :deep(.p-datatable-tbody > tr > td) {
  height: 48px;
}

.documents-table :deep(.p-datatable-column-header-content) {
  white-space: nowrap;
}

.documents-table__datatable {
  flex: 1;
  min-height: 0;

  --p-datatable-header-cell-background: var(--color-base-05);
  --p-datatable-header-cell-color: var(--color-text-02);
  --p-datatable-header-cell-border-color: var(--color-base-03);
  --p-datatable-body-cell-border-color: var(--color-base-03);
  --p-datatable-row-background: transparent;
  --p-datatable-row-color: var(--color-text-01);
  --p-datatable-row-striped-background: rgb(255 255 255 / 2%);
  --p-datatable-border-color: var(--color-base-03);
  --p-datatable-footer-background: var(--color-base-02);
  --p-datatable-paginator-top-border-color: var(--color-base-03);
}
</style>
