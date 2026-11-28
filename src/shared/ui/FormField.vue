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
        :label="isRevealed ? 'Скрыть пароль' : 'Показать пароль'"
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
  }>(),
  {
    error: undefined,
    type: 'text',
    autocomplete: undefined,
    placeholder: undefined,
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

  /* Позиционирование поверх инпута; вид и ховер — в IconButton. */
  .form-field__toggle {
    position: absolute;
    top: 50%;
    right: 0.35rem;
    transform: translateY(-50%);
  }
}

.form-field__input--with-toggle {
  padding-right: 2.75rem;
}

.form-field__error {
  color: var(--color-negative-text);
  font-size: 0.8rem;
  line-height: 1.35;
}
</style>
