<template>
  <AppDialog
    :visible="visible"
    title="Начать новый диалог?"
    @update:visible="emit('update:visible', $event)"
  >
    <EmptyState
      variant="inline"
      tone="negative"
      icon="pi pi-exclamation-triangle"
      description="Текущий диалог будет удалён. Это действие нельзя отменить."
    />

    <template #footer>
      <Button
        class="new-dialog-confirm__cancel"
        label="Отмена"
        aria-label="Отмена"
        severity="secondary"
        outlined
        @click="close"
      />
      <Button
        class="new-dialog-confirm__confirm"
        label="Новый диалог"
        @click="confirm"
      />
    </template>
  </AppDialog>
</template>

<script setup lang="ts">
import Button from 'primevue/button'
import { AppDialog, EmptyState } from '@/shared/ui'

defineProps<{
  visible: boolean
}>()

const emit = defineEmits<{
  'update:visible': [value: boolean]
  confirm: []
}>()

function close(): void {
  emit('update:visible', false)
}

function confirm(): void {
  emit('confirm')
  close()
}
</script>

<style scoped lang="scss">
@use '@/shared/styles/button' as button;

.new-dialog-confirm__cancel,
.new-dialog-confirm__confirm {
  --p-button-padding-y: 0.5rem;

  height: var(--app-control-height);
  min-height: var(--app-control-height);
}

.new-dialog-confirm__cancel {
  @include button.outlined-white;
}

.new-dialog-confirm__confirm {
  @include button.primary-button;
}
</style>
