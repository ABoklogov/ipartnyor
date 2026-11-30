<template>
  <AppDialog
    :visible="visible"
    title="Начать новый диалог?"
    @update:visible="emit('update:visible', $event)"
  >
    <div class="new-dialog-confirm__body">
      <i
        class="pi pi-exclamation-triangle new-dialog-confirm__icon"
        aria-hidden="true"
      />
      <p class="new-dialog-confirm__text">
        Текущий диалог будет удалён. Это действие нельзя отменить.
      </p>
    </div>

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
import { AppDialog } from '@/shared/ui'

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

.new-dialog-confirm__body {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
}

.new-dialog-confirm__icon {
  flex-shrink: 0;
  margin-top: 0.1rem;
  color: var(--color-negative-text);
  font-size: 1.5rem;
}

.new-dialog-confirm__text {
  margin: 0;
  color: var(--color-text-02);
  line-height: 1.5;
}

.new-dialog-confirm__cancel,
.new-dialog-confirm__confirm {
  --p-button-padding-y: 0.5rem;

  min-height: 2.75rem;
}

.new-dialog-confirm__cancel {
  @include button.outlined-white;
}

.new-dialog-confirm__confirm {
  @include button.primary-button;
}
</style>
