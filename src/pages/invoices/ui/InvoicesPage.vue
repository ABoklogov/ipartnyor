<template>
  <PageContainer fill>
    <div class="invoices-page">
      <div class="invoices-page__toolbar">
        <InvoicesActions
          :selected-file="selectedFile"
          :is-fetching="isFetching"
          :is-exporting="isExporting"
          :is-uploading="isUploading"
          @refresh="refresh"
          @export="onExport"
          @process="onProcessFile"
          @file-selected="onFileSelected"
        />

        <InvoicesFileMeta :file="selectedFile" />
      </div>

      <InvoicesError
        :message="errorMessage"
        @retry="refresh"
      />

      <InvoicesTable
        :invoices="invoices"
        :loading="isLoading || isFetching"
      />
    </div>
  </PageContainer>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useQuery } from '@tanstack/vue-query'
import { useToast } from 'primevue/usetoast'
import { invoicesQueryOptions } from '@/entities/invoice'
import {
  InvoicesActions,
  InvoicesError,
  InvoicesFileMeta,
  InvoicesTable,
  useInvoicesExport,
  useUploadInvoiceMutation,
} from '@/features/invoices'
import { getApiErrorMessage } from '@/shared/api'
import { PageContainer } from '@/shared/ui'

const toast = useToast()
const selectedFile = ref<File | null>(null)

const { data: invoicesData, isLoading, isFetching, error, refetch } =
  useQuery(invoicesQueryOptions())
const { mutateAsync: uploadFile, isPending: isUploading } = useUploadInvoiceMutation()
const { isExporting, exportInvoices } = useInvoicesExport()

const invoices = computed(() => invoicesData.value ?? [])
const errorMessage = computed(() =>
  error.value ? getApiErrorMessage(error.value) : '',
)

function refresh(): void {
  void refetch()
}

function clearFile(): void {
  selectedFile.value = null
}

function onFileSelected(file: File | null): void {
  if (!file) {
    selectedFile.value = null
    return
  }

  if (!/\.(pdf|jpe?g|png)$/i.test(file.name)) {
    clearFile()
    toast.add({
      severity: 'error',
      summary: 'Неподдерживаемый файл',
      detail: 'Выберите PDF или изображение (JPG/PNG).',
      life: 5000,
    })
    return
  }

  selectedFile.value = file
}

async function onProcessFile(): Promise<void> {
  const file = selectedFile.value
  if (!file || isUploading.value) return

  try {
    await uploadFile(file)
    clearFile()
    toast.add({
      severity: 'success',
      summary: 'Файл обработан',
      detail: 'Таблица счетов обновлена.',
      life: 4000,
    })
  } catch (uploadError) {
    toast.add({
      severity: 'error',
      summary: 'Не удалось обработать файл',
      detail: getApiErrorMessage(uploadError),
      life: 6000,
    })
  }
}

async function onExport(): Promise<void> {
  try {
    await exportInvoices()
    toast.add({
      severity: 'success',
      summary: 'Excel готов',
      detail: 'Файл со счетами скачан.',
      life: 4000,
    })
  } catch (exportError) {
    toast.add({
      severity: 'error',
      summary: 'Не удалось выгрузить счета',
      detail: getApiErrorMessage(exportError),
      life: 6000,
    })
  }
}
</script>

<style scoped lang="scss">
.invoices-page {
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: 0;
  gap: 1rem;
}

.invoices-page__toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: flex-end;
  gap: 0.75rem;
}

</style>
