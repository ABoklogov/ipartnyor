<template>
  <Button
    v-bind="$attrs"
    class="icon-button"
    severity="secondary"
    text
    rounded
    :icon="icon"
    :aria-label="label"
    :style="{ '--icon-button-color': color, '--icon-button-hover-color': hoverColor, '--icon-button-size': size }"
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
    /** Размер кнопки, например `2.75rem`. */
    size?: string
    /** Базовый цвет иконки. */
    color?: string
    /** Цвет иконки при наведении. */
    hoverColor?: string
  }>(),
  {
    size: 'var(--app-control-height)',
    color: 'var(--color-text-01)',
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
    width: var(--icon-button-size);
    min-width: var(--icon-button-size);
    height: var(--icon-button-size);
    min-height: var(--icon-button-size);
    padding: 0;
    border-radius: 50%;
  }

  /*
   * В secondary-text PrimeVue в hover меняет только фон, а цвет берёт из
   * базового токена, поэтому цвет задаём здесь (специфичность выше его правил).
   */
  &.p-button.p-button-secondary {
    color: var(--icon-button-color);
  }

  /* Неактивная кнопка не должна выглядеть активной. */
  &.p-button:disabled {
    color: var(--color-text-03);
  }

  &.p-button.p-button-secondary:hover:not(:disabled) {
    background: transparent;
    color: var(--icon-button-hover-color);
  }

  /* Фокус как у инпутов: их радиус (0.75rem) и общий ring. */
  &.p-button:focus-visible {
    border-radius: 0.75rem;
    @include focus.focus-ring;
  }

  :deep(.p-button-icon) {
    font-size: 1rem;
  }
}
</style>
