<template>
  <form
    class="auth-form"
    novalidate
    @submit="onSubmit"
  >
    <div class="auth-form__fields">
      <FormField
        id="register-name"
        v-model="name"
        v-bind="nameProps"
        name="name"
        label="Имя"
        autocomplete="name"
        placeholder="Имя"
        :error="errors.name"
      />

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
import { useRouter } from 'vue-router'
import { FormField } from '@/shared/ui'
import { signUp } from '../model/auth'
import { registerSchema, type RegisterFormValues } from '../model/schemas'

const router = useRouter()

const { handleSubmit, errors, defineField, isSubmitting } = useForm<RegisterFormValues>({
  validationSchema: toTypedSchema(registerSchema),
  initialValues: {
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  },
})

const [name, nameProps] = defineField('name')
const [email, emailProps] = defineField('email')
const [password, passwordProps] = defineField('password')
const [confirmPassword, confirmPasswordProps] = defineField('confirmPassword')

const onSubmit = handleSubmit((values) => {
  signUp(values)
  router.push('/')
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