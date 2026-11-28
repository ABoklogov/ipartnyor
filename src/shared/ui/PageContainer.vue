<template>
  <div
    class="page-container"
    :class="{ 'page-container--fill': fill }"
  >
    <slot />
  </div>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    /** Растянуть на всю высоту контентной области (например, для чата). */
    fill?: boolean
  }>(),
  {
    fill: false,
  },
)
</script>

<style scoped lang="scss">
.page-container {
  box-sizing: border-box;
  min-height: 100%;
  padding: 1.5rem 2rem;

  &--fill {
    height: 100%;
    min-height: 0;
  }
}

@media (max-width: 768px) {
  .page-container {
    padding: 1rem;
  }
}
</style>
