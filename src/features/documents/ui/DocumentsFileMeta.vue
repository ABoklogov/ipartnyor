<template>
  <div
    v-if="file"
    class="documents-file-meta"
  >
    <span
      class="documents-file-meta__name"
      :title="file.name"
    >
      <i
        class="pi pi-file"
        aria-hidden="true"
      />
      {{ file.name }}
    </span>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  file: File | null
}>()
</script>

<style scoped lang="scss">
.documents-file-meta {
  display: flex;
  order: -1;
  align-items: center;
  gap: 1rem;
  min-width: 0;
  color: var(--color-text-02);
  font-size: 0.875rem;
}

.documents-file-meta__name {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  max-width: 22rem;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}

@media (max-width: 768px) {
  .documents-file-meta {
    width: 100%;
    justify-content: space-between;
  }

  .documents-file-meta__name {
    max-width: 16rem;
  }
}
</style>
