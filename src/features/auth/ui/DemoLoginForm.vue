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
        type="password"
        autocomplete="one-time-code"
        reveal-label="Показать код"
        hide-label="Скрыть код"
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
import { useToast } from 'primevue/usetoast'
import { useRouter } from 'vue-router'
import { ROUTE_CHAT } from '@/shared/config'
import { FormField } from '@/shared/ui'
import { useDemoLoginMutation } from '../model/auth'
import { demoLoginSchema, type DemoLoginFormValues } from '../model/schemas'

const { handleSubmit, errors, defineField, isSubmitting } = useForm<DemoLoginFormValues>({
  validationSchema: toTypedSchema(demoLoginSchema),
  initialValues: { code: '' },
})

const [code, codeProps] = defineField('code')

const router = useRouter()
const toast = useToast()
const { mutateAsync: demoLogin } = useDemoLoginMutation()

const onSubmit = handleSubmit(async (values) => {
  try {
    await demoLogin(values)
    await router.push({ name: ROUTE_CHAT })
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
</style>