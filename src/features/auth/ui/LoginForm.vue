<template>
  <form
    class="auth-form"
    novalidate
    @submit="onSubmit"
  >
    <div class="auth-form__fields">
      <FormField
        id="login-email"
        v-model="email"
        v-bind="emailProps"
        name="email"
        label="Электронная почта"
        type="email"
        autocomplete="username"
        placeholder="Электронная почта"
        :error="errors.email"
      />

      <FormField
        id="login-password"
        v-model="password"
        v-bind="passwordProps"
        name="password"
        label="Пароль"
        type="password"
        autocomplete="current-password"
        placeholder="Пароль"
        maxlength="72"
        :error="errors.password"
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
import { useToast } from 'primevue/usetoast'
import { useRouter } from 'vue-router'
import { ROUTE_CHAT } from '@/shared/config'
import { FormField } from '@/shared/ui'
import { useSignInMutation } from '../model/auth'
import { loginSchema, type LoginFormValues } from '../model/schemas'

const router = useRouter()
const toast = useToast()
const { mutateAsync: signIn } = useSignInMutation()

const { handleSubmit, errors, defineField, isSubmitting } = useForm<LoginFormValues>({
  validationSchema: toTypedSchema(loginSchema),
  initialValues: {
    email: '',
    password: '',
  },
})

const [email, emailProps] = defineField('email')
const [password, passwordProps] = defineField('password')

const onSubmit = handleSubmit(async (values) => {
  try {
    await signIn(values)

    const { redirect } = router.currentRoute.value.query
    await router.push(typeof redirect === 'string' ? redirect : { name: ROUTE_CHAT })
  } catch (error) {
    toast.add({
      severity: 'error',
      summary: 'Не удалось войти',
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

@media (max-width: 760px) {
  .auth-form__submit {
    margin-top: 3.5rem;
  }
}
</style>
