<template>
  <div class="form-field">
    <label
      class="form-field__label"
      :for="id"
    >{{ label }}</label>
    <div class="form-field__control">
      <InputText
        :id="id"
        ref="inputRef"
        v-model="model"
        v-bind="$attrs"
        :type="inputType"
        :autocomplete="autocomplete"
        :placeholder="placeholder"
        :class="{ 'form-field__input--with-toggle': isPassword }"
        :invalid="Boolean(error)"
        :aria-invalid="Boolean(error)"
        :aria-describedby="error ? `${id}-error` : undefined"
        fluid
      />
      <IconButton
        v-if="isPassword"
        type="button"
        class="form-field__toggle"
        :icon="isRevealed ? 'pi pi-eye-slash' : 'pi pi-eye'"
        :label="isRevealed ? hideLabel : revealLabel"
        color="var(--color-text-02)"
        :aria-pressed="isRevealed"
        :aria-controls="id"
        @click="toggleVisibility"
      />
    </div>
    <small
      v-if="error"
      :id="`${id}-error`"
      class="form-field__error"
      role="alert"
    >{{ error }}</small>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, ref, type ComponentPublicInstance } from 'vue'
import InputText from 'primevue/inputtext'
import IconButton from './IconButton.vue'

defineOptions({
  inheritAttrs: false,
})

const props = withDefaults(
  defineProps<{
    /** Совпадает с `id` инпута и `for` у label. */
    id: string
    /** Текст подписи; визуально скрыт, но доступен скринридерам. */
    label: string
    /** Текст ошибки валидации; показывается под полем. */
    error?: string
    type?: string
    autocomplete?: string
    placeholder?: string
    /** Доступное имя кнопки, когда секрет скрыт. */
    revealLabel?: string
    /** Доступное имя кнопки, когда секрет показан. */
    hideLabel?: string
  }>(),
  {
    error: undefined,
    type: 'text',
    autocomplete: undefined,
    placeholder: undefined,
    revealLabel: 'Показать пароль',
    hideLabel: 'Скрыть пароль',
  },
)

const model = defineModel<string>({ default: '' })

/** Кнопка «глазик» есть только у паролей. */
const isPassword = computed(() => props.type === 'password')
const isRevealed = ref(false)
const inputType = computed(() => (isPassword.value && isRevealed.value ? 'text' : props.type))

const inputRef = ref<ComponentPublicInstance | null>(null)

function toggleVisibility() {
  isRevealed.value = !isRevealed.value

  // Возвращаем фокус в поле: после клика по кнопке курсор иначе остаётся на ней.
  nextTick(() => {
    const input = inputRef.value?.$el as HTMLInputElement | undefined
    input?.focus()
    input?.setSelectionRange(input.value.length, input.value.length)
  })
}
</script>

<style scoped lang="scss">
.form-field {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
}

.form-field__label {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  clip-path: inset(50%);
}

.form-field__control {
  position: relative;
  display: flex;

  /*
   * Кнопка занимает всю высоту поля (и ширину, равную высоте).
   * Вид, цвета и фокус — в IconButton.
   */
  .form-field__toggle.p-button {
    position: absolute;
    top: 0;
    right: 0;
    width: auto;
    min-width: 0;
    height: 100%;
    min-height: 0;
    aspect-ratio: 1 / 1;
    transform: none;
  }
}

.form-field__control :deep(.p-inputtext) {
  height: var(--app-control-height);
}

.form-field__input--with-toggle {
  padding-right: 3.6rem;
}

.form-field__error {
  color: var(--color-negative-text);
  font-size: 0.8rem;
  line-height: 1.35;
}
</style>
