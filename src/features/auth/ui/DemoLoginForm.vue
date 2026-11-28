<template>
  <form
    class="auth-form"
    novalidate
    @submit="onSubmit"
  >
    <div class="auth-form__fields">
      <FormField
        id="demo-code"
        v-model="code"
        v-bind="codeProps"
        name="code"
        label="Код доступа"
        placeholder="Код доступа"
        :error="errors.code"
      />

      <Button
        class="auth-form__submit"
        type="submit"
        label="Войти"
        icon="pi pi-chevron-right"
        iconPos="right"
        :loading="isSubmitting"
        fluid
      />
    </div>
  </form>
</template>

<script setup lang="ts">
import { useForm } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/zod'
import Button from 'primevue/button'
import { FormField } from '@/shared/ui'
import { demoLogin } from '../model/auth'
import { demoLoginSchema, type DemoLoginFormValues } from '../model/schemas'

const { handleSubmit, errors, defineField, isSubmitting } = useForm<DemoLoginFormValues>({
  validationSchema: toTypedSchema(demoLoginSchema),
  initialValues: { code: '' },
})

const [code, codeProps] = defineField('code')

const onSubmit = handleSubmit((values) => {
  demoLogin(values)
})
</script>

<style scoped lang="scss">
@use './auth-form' as form;

.auth-form {
  @include form.auth-form($fields-gap: 1.15rem, $submit-margin-top: 2.8rem);
}

.auth-form__submit {
  :deep(.p-button-root) {
    position: relative;
  }

  :deep(.p-button-icon) {
    position: absolute;
    right: 1.1rem;
    top: 50%;
    font-size: 1.6rem;
    transform: translateY(-50%);
  }
}

</style>