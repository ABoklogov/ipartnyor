<template>
  <div
    v-if="message"
    class="documents-error"
    role="alert"
  >
    <i
      class="pi pi-exclamation-circle"
      aria-hidden="true"
    />
    <span>{{ message }}</span>
    <Button
      class="documents-error__retry"
      label="Повторить"
      severity="secondary"
      outlined
      @click="emit('retry')"
    />
  </div>
</template>

<script setup lang="ts">
import Button from 'primevue/button'

defineProps<{
  message: string
}>()

const emit = defineEmits<{
  retry: []
}>()
</script>

<style scoped lang="scss">
@use '@/shared/styles/button' as button;

.documents-error {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  gap: 0.5rem;
  padding: 0.25rem 1rem;
  color: var(--color-negative-text);
  background: rgb(249 112 102 / 10%);
  border: 1px solid rgb(249 112 102 / 35%);
  border-radius: 0.75rem;

  &__retry {
    @include button.outlined-white;
    flex-shrink: 0;
  }
}
</style>
