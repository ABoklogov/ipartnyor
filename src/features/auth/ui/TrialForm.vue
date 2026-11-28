<template>
  <form
    class="auth-form"
    novalidate
    @submit="onSubmit"
  >
    <div class="auth-form__fields">
      <FormField
        id="trial-email"
        v-model="email"
        v-bind="emailProps"
        name="email"
        label="Электронная почта"
        type="email"
        autocomplete="email"
        placeholder="Электронная почта"
        :error="errors.email"
      />

      <Button
        class="auth-form__submit"
        type="submit"
        label="Получить доступ"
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
import { requestTrial } from '../model/auth'
import { trialSchema, type TrialFormValues } from '../model/schemas'

const { handleSubmit, errors, defineField, isSubmitting } = useForm<TrialFormValues>({
  validationSchema: toTypedSchema(trialSchema),
  initialValues: { email: '' },
})

const [email, emailProps] = defineField('email')

const onSubmit = handleSubmit((values) => {
  requestTrial(values)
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