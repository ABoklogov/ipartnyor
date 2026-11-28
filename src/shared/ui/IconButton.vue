<template>
  <Button
    v-bind="$attrs"
    class="icon-button"
    severity="secondary"
    text
    rounded
    :icon="icon"
    :aria-label="label"
    :style="{ '--icon-button-hover-color': hoverColor }"
  />
</template>

<script setup lang="ts">
import Button from 'primevue/button'

defineOptions({
  inheritAttrs: false,
})

withDefaults(
  defineProps<{
    /** Класс иконки PrimeIcons, например `pi pi-eye`. */
    icon: string
    /** Доступное имя: у кнопки нет текста, поэтому `aria-label` обязателен. */
    label: string
    /** Цвет иконки при наведении. */
    hoverColor?: string
  }>(),
  {
    hoverColor: 'var(--color-primary)',
  },
)
</script>

<style scoped lang="scss">
@use '@/shared/styles/focus' as focus;
/*
 * Кнопка только с иконкой: по ховеру меняется только цвет,
 * фон остаётся прозрачным. Задаём это токенами PrimeVue,
 * чтобы не переопределять его hover-стили по специфичности.
 */
.icon-button {
  --p-button-text-secondary-background: transparent;
  --p-button-text-secondary-hover-background: transparent;
  --p-button-text-secondary-active-background: transparent;

  transition: color 0.2s;

  &.p-button {
    width: 2rem;
    min-width: 2rem;
    height: 2rem;
    min-height: 2rem;
    padding: 0;
    border-radius: 50%;
  }

  /*
   * В secondary-text PrimeVue в hover меняет только фон, а цвет берёт из
   * базового токена, поэтому цвет задаём здесь (специфичность выше его правил).
   */
  &.p-button.p-button-secondary {
    color: var(--color-text-03);
  }

  &.p-button.p-button-secondary:hover:not(:disabled) {
    background: transparent;
    color: var(--icon-button-hover-color);
  }

  /* Фокус как у инпутов — общий миксин. */
  &.p-button:focus-visible {
    @include focus.focus-ring;
  }

  :deep(.p-button-icon) {
    font-size: 1rem;
  }
}
</style>
