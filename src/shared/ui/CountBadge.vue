<template>
  <span class="count-badge">{{ count }}</span>
</template>

<script setup lang="ts">
defineProps<{
  count: number
}>()
</script>

<style scoped lang="scss">
.count-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 1.35rem;
  height: 1.35rem;
  padding: 0 0.3rem;
  color: #fff;
  background: var(--color-primary);
  border: 1px solid var(--color-primary);
  border-radius: 50%;
  font-size: 0.75rem;
  font-weight: 500;
}
</style>
