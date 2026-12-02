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
import { useToast } from 'primevue/usetoast'
import { FormField } from '@/shared/ui'
import { useRequestTrialMutation } from '../model/auth'
import { trialSchema, type TrialFormValues } from '../model/schemas'

const { handleSubmit, errors, defineField, isSubmitting } = useForm<TrialFormValues>({
  validationSchema: toTypedSchema(trialSchema),
  initialValues: { email: '' },
})

const [email, emailProps] = defineField('email')

const toast = useToast()
const { mutateAsync: requestTrial } = useRequestTrialMutation()

const onSubmit = handleSubmit(async (values) => {
  try {
    const result = await requestTrial(values)
    const isSent = result.status === 'sent'
    const isFailed = result.status === 'mail_failed'

    toast.add({
      severity: isFailed ? 'error' : isSent ? 'success' : 'info',
      summary: isFailed
        ? 'Не удалось отправить письмо'
        : isSent
          ? 'Письмо отправлено'
          : 'Доступ уже активирован',
      detail: result.message || `Ссылка на демо-доступ отправлена на ${values.email}.`,
      life: 8000,
    })
  } catch (error) {
    toast.add({
      severity: 'error',
      summary: 'Не удалось получить доступ',
      detail: error instanceof Error ? error.message : 'Попробуйте позже.',
      life: 5000,
    })
  }
})
</script>

<style scoped lang="scss">
@use './auth-form' as form;

.auth-form {
  @include form.auth-form($fields-gap: 1.15rem, $submit-margin-top: 2.8rem);
}
</style>