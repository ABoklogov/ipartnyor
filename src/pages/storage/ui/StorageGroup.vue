<template>
  <section class="storage-page__group">
    <h2 class="storage-page__group-title">
      {{ title }}
      <CountBadge :count="samples.length" />
    </h2>

    <div class="storage-page__grid">
      <StorageCard
        v-for="sample in samples"
        :key="sample.id"
        :sample="sample"
      />
    </div>
  </section>
</template>

<script setup lang="ts">
import type { Sample } from '@/entities/sample'
import StorageCard from './StorageCard.vue'
import { CountBadge } from '@/shared/ui'

defineProps<{
  title: string
  samples: Sample[]
}>()
</script>

<style scoped lang="scss">
.storage-page__group {
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}

.storage-page__group-title {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin: 0;
  color: var(--color-text-01);
  font-size: 1rem;
  font-weight: 600;

}

.storage-page__grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(20rem, 1fr));
  gap: 0.75rem;
}

@media (max-width: 768px) {
  .storage-page__grid {
    grid-template-columns: 1fr;
  }
}
</style>
