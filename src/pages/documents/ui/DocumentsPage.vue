<template>
  <PageContainer fill>
    <div class="documents-page">
      <div class="documents-page__toolbar">
        <DocumentsActions
          :selected-file="selectedFile"
          :is-fetching="isFetching"
          :is-exporting="isExporting"
          :is-uploading="isUploading"
          @refresh="refresh"
          @export="onExport"
          @process="onProcessFile"
          @file-selected="onFileSelected"
        />

        <DocumentsFileMeta :file="selectedFile" />
      </div>

      <DocumentsError
        :message="errorMessage"
        @retry="refresh"
      />

      <DocumentsTable
        :documents="documents"
        :loading="isLoading || isFetching"
      />
    </div>
  </PageContainer>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useQuery } from '@tanstack/vue-query'
import { useToast } from 'primevue/usetoast'
import { repairsQueryOptions } from '@/entities/repair'
import {
  DocumentsActions,
  DocumentsError,
  DocumentsFileMeta,
  DocumentsTable,
  useRepairsExport,
  useUploadRepairMutation,
} from '@/features/documents'
import { getApiErrorMessage } from '@/shared/api'
import { PageContainer } from '@/shared/ui'

const toast = useToast()
const selectedFile = ref<File | null>(null)

const { data: documentsData, isLoading, isFetching, error, refetch } =
  useQuery(repairsQueryOptions())
const { mutateAsync: uploadFile, isPending: isUploading } = useUploadRepairMutation()
const { isExporting, exportRepairs } = useRepairsExport()

const documents = computed(() => documentsData.value ?? [])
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
      detail: 'Таблица документов обновлена.',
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
    await exportRepairs()
    toast.add({
      severity: 'success',
      summary: 'Excel готов',
      detail: 'Файл с документами скачан.',
      life: 4000,
    })
  } catch (exportError) {
    toast.add({
      severity: 'error',
      summary: 'Не удалось выгрузить документы',
      detail: getApiErrorMessage(exportError),
      life: 6000,
    })
  }
}
</script>

<style scoped lang="scss">
.documents-page {
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: 0;
  gap: 1rem;
}

.documents-page__toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: flex-end;
  gap: 0.75rem;
}
</style>
