<template>
  <div class="invoices-table">
    <div class="invoices-table__top">
      <span class="invoices-table__total">Всего: {{ invoices.length }}</span>
      <PaginationControls
        :first="first"
        :rows="rowsPerPage"
        :total-records="invoices.length"
        class="invoices-table__pagination"
        @page="onPage"
      />
    </div>

    <DataTable
      :value="pagedInvoices"
      class="invoices-table__datatable"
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
        <LoadingSpinner label="Загрузка счетов" />
      </template>

      <template #empty>
        <div class="invoices-table__empty">
          <EmptyState
            compact
            icon="pi pi-inbox"
            description="Счетов пока нет"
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
import type { InvoiceRow } from '@/entities/invoice'
import { EmptyState, LoadingSpinner, PaginationControls } from '@/shared/ui'

const props = defineProps<{
  invoices: InvoiceRow[]
  loading: boolean
}>()

const currencyFormatter = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: 'RUB',
  maximumFractionDigits: 2,
})

/** Колонки — все ключи, которые реально пришли с сервера. */
const columns = computed(() => {
  const fields = new Set<string>()

  for (const row of props.invoices) {
    Object.keys(row).forEach((field) => fields.add(field))
  }

  return [...fields].map((field) => ({
    field,
    header: field,
    minWidth: minWidthFor(field),
  }))
})

const rowsPerPage = 10
const first = ref(0)
const pagedInvoices = computed(() =>
  props.invoices.slice(first.value, first.value + rowsPerPage),
)

watch(
  () => props.invoices.length,
  (length) => {
    if (first.value >= length) first.value = 0
  },
)

/** Ширина по длине заголовка, без списка полей. */
function minWidthFor(field: string): string {
  const width = Math.min(Math.max(8, field.length * 0.65 + 3), 22)

  return `${width}rem`
}

function formatCell(value: InvoiceRow[string]): string {
  if (Array.isArray(value)) {
    return value.length ? value.join(', ') : '—'
  }

  if (typeof value === 'number') {
    return Number.isFinite(value) ? currencyFormatter.format(value) : '—'
  }

  return value === null || value === undefined || value === '' ? '—' : String(value)
}

function onPage(firstValue: number): void {
  first.value = firstValue
}
</script>

<style scoped lang="scss">
@use '@/shared/styles/scrollbar' as scrollbar;

.invoices-table {
  display: flex;
  flex: 1;
  flex-direction: column;
  min-height: 0;
  overflow: hidden;
  background: var(--color-base-02);
  border: 1px solid var(--color-base-03);
  border-radius: 0.75rem;
}

.invoices-table :deep(.p-datatable-table-container) {
  position: relative;
  @include scrollbar.scrollbar;
}

.invoices-table__empty {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
  pointer-events: none;
}

.invoices-table :deep(.p-datatable-mask) {
  background: rgb(16 15 20 / 75%);
}

.invoices-table__top {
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

.invoices-table__total {
  color: var(--color-text-02);
  /* 14px */
  font-size: 1rem;
}

.invoices-table__pagination {
  flex-shrink: 0;
  margin-left: auto;
}

.invoices-table :deep(.p-datatable-thead > tr > th) {
  height: 48px;
  padding-block: 0;
  white-space: nowrap;
}

.invoices-table :deep(.p-datatable-tbody > tr > td) {
  height: 48px;
}

.invoices-table :deep(.p-datatable-column-header-content) {
  white-space: nowrap;
}

.invoices-table__datatable {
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
