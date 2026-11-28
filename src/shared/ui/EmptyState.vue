<template>
  <div
    class="empty-state"
    :class="{ 'empty-state--fill': fill }"
  >
    <i
      :class="['empty-state__icon', icon]"
      aria-hidden="true"
    />
    <h1 class="empty-state__title">
      {{ title }}
    </h1>
    <p class="empty-state__description">
      {{ description }}
    </p>
  </div>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    /** Класс иконки PrimeIcons, например `pi pi-comments`. */
    icon: string
    title: string
    description: string
    /** Растянуть на всю высоту контейнера (например, внутри скролла чата). */
    fill?: boolean
  }>(),
  {
    fill: false,
  },
)
</script>

<style scoped lang="scss">
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.6rem;
  min-height: 60vh;
  padding: 2rem 1rem;
  color: var(--color-text-02);
  text-align: center;

  &--fill {
    flex: 1;
    min-height: 100%;
  }

  &__icon {
    color: var(--color-primary);
    font-size: 2.5rem;
  }

  &__title {
    margin: 0;
    color: var(--color-text-01);
    font-size: 1.35rem;
    font-weight: 600;
  }

  &__description {
    max-width: 34rem;
    margin: 0;
    font-size: 0.95rem;
    line-height: 1.5;
  }
}
</style>
