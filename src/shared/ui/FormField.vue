<template>
  <div class="form-field">
    <label
      class="form-field__label"
      :for="id"
    >{{ label }}</label>
    <InputText
      :id="id"
      v-model="model"
      v-bind="$attrs"
      :type="type"
      :autocomplete="autocomplete"
      :placeholder="placeholder"
      :invalid="Boolean(error)"
      :aria-invalid="Boolean(error)"
      :aria-describedby="error ? `${id}-error` : undefined"
      fluid
    />
    <small
      v-if="error"
      :id="`${id}-error`"
      class="form-field__error"
      role="alert"
    >{{ error }}</small>
  </div>
</template>

<script setup lang="ts">
import InputText from 'primevue/inputtext'

defineOptions({
  inheritAttrs: false,
})

withDefaults(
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

.form-field__error {
  color: var(--color-negative-text);
  font-size: 0.8rem;
  line-height: 1.35;
}
</style>
