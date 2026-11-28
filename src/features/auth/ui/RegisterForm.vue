<template>
  <form
    class="auth-form"
    novalidate
    @submit="onSubmit"
  >
    <div class="auth-form__fields">
      <FormField
        id="register-email"
        v-model="email"
        v-bind="emailProps"
        name="email"
        label="Электронная почта"
        type="email"
        autocomplete="email"
        placeholder="Электронная почта"
        :error="errors.email"
      />

      <FormField
        id="register-password"
        v-model="password"
        v-bind="passwordProps"
        name="password"
        label="Пароль"
        type="password"
        autocomplete="new-password"
        placeholder="Пароль"
        maxlength="72"
        :error="errors.password"
      />

      <FormField
        id="register-confirm-password"
        v-model="confirmPassword"
        v-bind="confirmPasswordProps"
        name="confirmPassword"
        label="Повторите пароль"
        type="password"
        autocomplete="new-password"
        placeholder="Повторите пароль"
        maxlength="72"
        :error="errors.confirmPassword"
      />

      <Button
        class="auth-form__submit"
        type="submit"
        label="Зарегистрироваться"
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
import { useRouter } from 'vue-router'
import { AuthApiError } from '@/entities/auth'
import { ROUTE_CHAT } from '@/shared/config'
import { FormField } from '@/shared/ui'
import { useSignUpMutation } from '../model/auth'
import { registerSchema, type RegisterFormValues } from '../model/schemas'

const router = useRouter()
const toast = useToast()
const { mutateAsync: signUp } = useSignUpMutation()

const { handleSubmit, errors, defineField, isSubmitting, setFieldError } = useForm<RegisterFormValues>({
  validationSchema: toTypedSchema(registerSchema),
  initialValues: {
    email: '',
    password: '',
    confirmPassword: '',
  },
})

const [email, emailProps] = defineField('email')
const [password, passwordProps] = defineField('password')
const [confirmPassword, confirmPasswordProps] = defineField('confirmPassword')

const onSubmit = handleSubmit(async (values) => {
  try {
    await signUp(values)
    await router.push({ name: ROUTE_CHAT })
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Попробуйте позже.'

    toast.add({
      severity: 'error',
      summary: 'Не удалось создать аккаунт',
      detail: message,
      life: 5000,
    })

    if (error instanceof AuthApiError && error.status === 409) {
      setFieldError('email', message)
    }
  }
})
</script>

<style scoped lang="scss">
@use './auth-form' as form;

.auth-form {
  @include form.auth-form($fields-gap: 1.15rem, $submit-margin-top: 2.8rem);
}
</style>