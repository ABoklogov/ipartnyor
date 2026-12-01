<template>
  <p
    v-if="file"
    class="pdf-file-meta"
    :title="file.name"
  >
    <i
      class="pi pi-file-pdf"
      aria-hidden="true"
    />
    {{ file.name }}
  </p>
</template>

<script setup lang="ts">
defineProps<{
  file: File | null
}>()
</script>

<style scoped lang="scss">
.pdf-file-meta {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  max-width: 100%;
  margin: 0;
  overflow: hidden;
  color: var(--color-text-02);
  font-size: 0.875rem;
  white-space: nowrap;
  text-overflow: ellipsis;
}
</style>
