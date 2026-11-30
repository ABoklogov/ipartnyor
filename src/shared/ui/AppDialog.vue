<template>
  <Dialog
    :visible="visible"
    modal
    class="app-dialog"
    :style="dialogStyle"
    :draggable="false"
    :closable="false"
    @update:visible="emit('update:visible', $event)"
  >
    <template #header>
      <div class="app-dialog__header">
        <span class="app-dialog__title">{{ title }}</span>
        <IconButton
          v-if="closable"
          class="app-dialog__close"
          icon="pi pi-times"
          :label="closeLabel"
          @click="close"
        />
      </div>
    </template>

    <slot />

    <template
      v-if="$slots.footer"
      #footer
    >
      <slot name="footer" />
    </template>
  </Dialog>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import Dialog from 'primevue/dialog'
import IconButton from './IconButton.vue'

const props = withDefaults(
  defineProps<{
    visible: boolean
    title: string
    /** Ширина панели. */
    width?: string
    /** Ограничение по ширине, по умолчанию — не шире вьюпорта. */
    maxWidth?: string
    /** Показывать крестик в шапке. */
    closable?: boolean
    /** Доступное имя крестика. */
    closeLabel?: string
  }>(),
  {
    width: '28rem',
    maxWidth: 'calc(100vw - 2rem)',
    closable: true,
    closeLabel: 'Закрыть',
  },
)

const emit = defineEmits<{
  'update:visible': [value: boolean]
}>()

const dialogStyle = computed(() => ({
  width: props.width,
  maxWidth: props.maxWidth,
}))

function close(): void {
  emit('update:visible', false)
}
</script>

<style scoped lang="scss">
.app-dialog__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  width: 100%;
}

.app-dialog__title {
  color: var(--color-text-01);
  font-size: 1.25rem;
  font-weight: 600;
  line-height: 1.2;
}
</style>
