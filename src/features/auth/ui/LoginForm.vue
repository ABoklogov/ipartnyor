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
import { useRouter } from 'vue-router'
import { FormField } from '@/shared/ui'
import { signIn } from '../model/auth'
import { loginSchema, type LoginFormValues } from '../model/schemas'

const router = useRouter()

const { handleSubmit, errors, defineField, isSubmitting } = useForm<LoginFormValues>({
  validationSchema: toTypedSchema(loginSchema),
  initialValues: {
    email: '',
    password: '',
  },
})

const [email, emailProps] = defineField('email')
const [password, passwordProps] = defineField('password')

const onSubmit = handleSubmit((values) => {
  signIn(values)

  const { redirect } = router.currentRoute.value.query
  router.push(typeof redirect === 'string' ? redirect : '/')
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

@media (max-width: 760px) {
  .auth-form__submit {
    margin-top: 3.5rem;
  }
}
</style>
