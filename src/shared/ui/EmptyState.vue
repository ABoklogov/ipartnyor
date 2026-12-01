<template>
  <div
    class="empty-state"
    :class="{
      'empty-state--fill': fill,
      'empty-state--compact': compact,
      'empty-state--inline': variant === 'inline',
      'empty-state--negative': tone === 'negative',
    }"
  >
    <i
      :class="['empty-state__icon', icon]"
      aria-hidden="true"
    />
    <h1
      v-if="title"
      class="empty-state__title"
    >
      {{ title }}
    </h1>
    <p
      v-if="description"
      class="empty-state__description"
    >
      {{ description }}
    </p>
  </div>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    /** Класс иконки PrimeIcons, например `pi pi-comments`. */
    icon: string
    title?: string
    description?: string
    /** Растянуть на всю высоту контейнера (например, внутри скролла чата). */
    fill?: boolean
    /** Убрать большие отступы пустого состояния (для блока внутри карточки). */
    compact?: boolean
    /** `page` — по центру, `inline` — иконка и текст в строку. */
    variant?: 'page' | 'inline'
    tone?: 'primary' | 'negative'
  }>(),
  {
    title: undefined,
    description: undefined,
    fill: false,
    compact: false,
    variant: 'page',
    tone: 'primary',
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

  &--compact {
    min-height: 0;
    padding: 0;
  }

  &--inline {
    flex-direction: row;
    align-items: flex-start;
    justify-content: flex-start;
    gap: 0.75rem;
    min-height: 0;
    padding: 0;
    text-align: left;
  }

  &__icon {
    color: var(--color-primary);
    font-size: 2.5rem;

    .empty-state--inline & {
      margin-top: 0.1rem;
      font-size: 1.5rem;
    }

    .empty-state--negative & {
      color: var(--color-negative-text);
    }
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
