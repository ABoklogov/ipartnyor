<template>
  <AuthLayout>
    <div class="auth-form">
      <h1 class="auth-form__title">
        Создание учётной записи
      </h1>
      <RegisterForm />
      <AuthFooter />
    </div>
  </AuthLayout>
</template>

<script setup lang="ts">
import { AuthLayout } from '@/widgets/auth-layout'
import { RegisterForm, AuthFooter } from '@/features/auth'
</script>

<style scoped lang="scss">
@use '@/features/auth/ui/auth-form' as form;

.auth-form {
  @include form.auth-form;
}

.auth-form__title {
  margin: 0 0 2rem;
  color: var(--color-text-01);
  font-size: clamp(1.35rem, 2vw, 1.65rem);
  font-weight: 600;
  letter-spacing: -0.025em;
  text-align: center;
}
</style>
