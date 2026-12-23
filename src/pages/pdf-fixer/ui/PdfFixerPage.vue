<template>
  <PageContainer fill>
    <div class="pdf-fixer">
      <section class="pdf-fixer__card">
        <EmptyState
          compact
          icon="pi pi-file-pdf"
          description="Загрузите PDF — страницы автоматически перевернутся в правильную ориентацию."
        />

        <div class="pdf-fixer__actions">
          <Button
            class="pdf-fixer__action pdf-fixer__action--outlined"
            label="Выбрать файл"
            aria-label="Выбрать файл"
            icon="pi pi-paperclip"
            severity="secondary"
            outlined
            @click="chooseFile"
          />
          <Button
            class="pdf-fixer__action pdf-fixer__action--primary app-button--with-icon"
            label="Исправить PDF"
            aria-label="Исправить PDF"
            icon="pi pi-wrench"
            :disabled="!selectedFile"
            :loading="isFixing"
            @click="onFix"
          />
          <input
            ref="fileInput"
            class="pdf-fixer__file-input"
            type="file"
            accept=".pdf,application/pdf"
            @change="onFileChange"
          >
        </div>

        <PdfFileMeta :file="selectedFile" />
      </section>
    </div>
  </PageContainer>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import Button from 'primevue/button'
import { useToast } from 'primevue/usetoast'
import { PdfFileMeta, useFixPdf } from '@/features/pdf-fixer'
import { getApiErrorMessage } from '@/shared/api'
import { EmptyState, PageContainer } from '@/shared/ui'

const toast = useToast()
const fileInput = ref<HTMLInputElement | null>(null)
const selectedFile = ref<File | null>(null)
const { isFixing, fix } = useFixPdf()

function chooseFile(): void {
  fileInput.value?.click()
}

function onFileChange(event: Event): void {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0] ?? null

  // Сбрасываем input, чтобы можно было выбрать тот же файл повторно.
  input.value = ''

  if (!file) {
    selectedFile.value = null
    return
  }

  if (!/\.pdf$/i.test(file.name) && file.type !== 'application/pdf') {
    selectedFile.value = null
    toast.add({
      severity: 'error',
      summary: 'Неподдерживаемый файл',
      detail: 'Выберите PDF-документ.',
      life: 5000,
    })
    return
  }

  selectedFile.value = file
}

async function onFix(): Promise<void> {
  const file = selectedFile.value
  if (!file || isFixing.value) return

  try {
    const result = await fix(file)
    if (!result) return

    toast.add({
      severity: 'success',
      summary: 'Готово',
      detail: `Файл ${file.name} исправлен и скачан.`,
      life: 5000,
    })
  } catch (fixError) {
    toast.add({
      severity: 'error',
      summary: 'Не удалось исправить PDF',
      detail: getApiErrorMessage(fixError),
      life: 6000,
    })
  }
}
</script>

<style scoped lang="scss">
@use '@/shared/styles/button' as button;

.pdf-fixer {
  display: flex;
  height: 100%;
  justify-content: center;
}

.pdf-fixer__card {
  display: flex;
  flex-direction: column;
  align-items: center;
  flex: 1;
  gap: 1rem;
  width: 100%;
  padding: 2.5rem 2rem;
  justify-content: center;
  text-align: center;
  background: var(--color-base-02);
  border: 1px solid var(--color-base-03);
  border-radius: 0.75rem;
}

.pdf-fixer__actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.5rem;
}

.pdf-fixer__action {
  --p-button-padding-y: 0.5rem;

  height: var(--app-control-height);
  min-height: var(--app-control-height);
}

.pdf-fixer__action--outlined {
  @include button.outlined-white;
}

.pdf-fixer__action--primary {
  @include button.primary-button;
}

.pdf-fixer__action:disabled {
  cursor: not-allowed;
  opacity: 0.55;
}

.pdf-fixer__file-input {
  display: none;
}


@media (max-width: 768px) {
  .pdf-fixer__card {
    padding: 2rem 1rem;
  }
}
</style>
