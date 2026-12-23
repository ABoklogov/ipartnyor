<template>
  <div class="invoices-actions">
    <Button
      class="invoices-actions__action invoices-actions__action--outlined app-button--with-icon"
      label="Обновить"
      aria-label="Обновить"
      icon="pi pi-refresh"
      severity="secondary"
      outlined
      :loading="isFetching"
      @click="emit('refresh')"
    />
    <Button
      class="invoices-actions__action invoices-actions__action--outlined app-button--with-icon"
      label="Выгрузить в Excel"
      aria-label="Выгрузить в Excel"
      icon="pi pi-file-excel"
      severity="secondary"
      outlined
      :loading="isExporting"
      @click="emit('export')"
    />
    <Button
      class="invoices-actions__action invoices-actions__action--outlined app-button--with-icon"
      label="Выбрать файл"
      aria-label="Выбрать файл"
      icon="pi pi-paperclip"
      severity="secondary"
      outlined
      @click="chooseFile"
    />
    <Button
      class="invoices-actions__action invoices-actions__action--primary app-button--with-icon"
      label="Обработать файл"
      aria-label="Обработать файл"
      icon="pi pi-cog"
      :disabled="!selectedFile"
      :loading="isUploading"
      @click="emit('process')"
    />
    <input
      ref="fileInput"
      class="invoices-actions__file-input"
      type="file"
      accept=".pdf,.jpg,.jpeg,.png"
      @change="onFileChange"
    >
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import Button from 'primevue/button'

defineProps<{
  selectedFile: File | null
  isFetching: boolean
  isExporting: boolean
  isUploading: boolean
}>()

const emit = defineEmits<{
  refresh: []
  export: []
  process: []
  'file-selected': [file: File | null]
}>()

const fileInput = ref<HTMLInputElement | null>(null)

function chooseFile(): void {
  fileInput.value?.click()
}

function onFileChange(event: Event): void {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0] ?? null

  // Сбрасываем input, чтобы можно было выбрать тот же файл повторно.
  input.value = ''
  emit('file-selected', file)
}
</script>

<style scoped lang="scss">
@use '@/shared/styles/button' as button;

.invoices-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-left: auto;
}

.invoices-actions__action {
  --p-button-padding-y: 0.5rem;

  height: var(--app-control-height);
  min-height: var(--app-control-height);
}

.invoices-actions__action--outlined {
  @include button.outlined-white;
}

.invoices-actions__action--primary {
  @include button.primary-button;
}

.invoices-actions__action:disabled {
  cursor: not-allowed;
  opacity: 0.55;
}

.invoices-actions__file-input {
  display: none;
}

@media (max-width: 768px) {
  .invoices-actions__action {
    width: var(--app-control-height);
    min-width: var(--app-control-height);
    padding-inline: 0;

    :deep(.p-button-label) {
      display: none;
    }

    :deep(.p-button-icon) {
      margin: 0;
    }
  }
}
</style>
