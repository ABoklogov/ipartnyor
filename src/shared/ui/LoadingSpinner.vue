<template>
  <span
    class="spinner"
    role="status"
    :aria-label="label"
    :style="{ '--spinner-size': size }"
  />
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    /** Размер кольца, например `3.5rem`. */
    size?: string
    /** Доступное имя для скринридеров. */
    label?: string
  }>(),
  {
    size: '3.5rem',
    label: 'Загрузка',
  },
)
</script>

<style scoped lang="scss">
/* Те же параметры, что у спиннера стартового лоадера (app/styles/loader.css). */
.spinner {
  display: inline-block;
  width: var(--spinner-size);
  height: var(--spinner-size);
  border: 3px solid rgb(255 255 255 / 15%);
  border-top-color: var(--color-primary);
  border-radius: 50%;
  animation: spinner-rotate 0.8s linear infinite;
}

@keyframes spinner-rotate {
  to {
    transform: rotate(360deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .spinner {
    animation: none;
  }
}
</style>
