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

      <div class="register-consents">
        <label class="register-consents__option">
          <Checkbox
            v-model="personalData"
            v-bind="personalDataProps"
            binary
            input-id="register-personal-data"
            :invalid="Boolean(errors.personalData)"
          />
          <span>
            Я согласен на обработку персональных данных.
            <RouterLink :to="{ name: ROUTE_POLICY_PERSONAL_DATA }">
              Политика обработки ПДн
            </RouterLink>
          </span>
        </label>
        <p
          v-if="errors.personalData"
          class="register-consents__error"
          role="alert"
        >
          {{ errors.personalData }}
        </p>

        <label class="register-consents__option">
          <Checkbox
            v-model="offerAgreement"
            v-bind="offerAgreementProps"
            binary
            input-id="register-offer-agreement"
            :invalid="Boolean(errors.offerAgreement)"
          />
          <span>
            Я принимаю
            <RouterLink :to="{ name: ROUTE_POLICY_OFFER }">публичную оферту</RouterLink>
            и
            <RouterLink :to="{ name: ROUTE_POLICY_CONFIDENTIALITY }">
              соглашение о конфиденциальности
            </RouterLink>.
          </span>
        </label>
        <p
          v-if="errors.offerAgreement"
          class="register-consents__error"
          role="alert"
        >
          {{ errors.offerAgreement }}
        </p>

        <p class="register-consents__cookie">
          <RouterLink :to="{ name: ROUTE_POLICY_COOKIES }">
            Политика использования cookie
          </RouterLink>
        </p>
      </div>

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
import { useQueryClient } from '@tanstack/vue-query'
import Button from 'primevue/button'
import Checkbox from 'primevue/checkbox'
import { useToast } from 'primevue/usetoast'
import { useRouter } from 'vue-router'
import { AuthApiError } from '@/entities/auth'
import {
  acceptConsentRequest,
  buildConsentDocuments,
  consentPolicyRequest,
  consentStatusRequest,
  legalDocumentsRequest,
  legalKeys,
} from '@/entities/legal'
import {
  ROUTE_CHAT,
  ROUTE_POLICY_CONFIDENTIALITY,
  ROUTE_POLICY_COOKIES,
  ROUTE_POLICY_OFFER,
  ROUTE_POLICY_PERSONAL_DATA,
} from '@/shared/config'
import { FormField } from '@/shared/ui'
import { useSignUpMutation } from '../model/auth'
import { registerSchema, type RegisterFormValues } from '../model/schemas'

const router = useRouter()
const toast = useToast()
const queryClient = useQueryClient()
const { mutateAsync: signUp } = useSignUpMutation()

const { handleSubmit, errors, defineField, isSubmitting, setFieldError } = useForm<RegisterFormValues>({
  validationSchema: toTypedSchema(registerSchema),
  initialValues: {
    email: '',
    password: '',
    confirmPassword: '',
    personalData: false,
    offerAgreement: false,
  },
})

const [email, emailProps] = defineField('email')
const [password, passwordProps] = defineField('password')
const [confirmPassword, confirmPasswordProps] = defineField('confirmPassword')
const [personalData, personalDataProps] = defineField('personalData')
const [offerAgreement, offerAgreementProps] = defineField('offerAgreement')

async function recordRegistrationConsents(): Promise<void> {
  const [registry, policy, current] = await Promise.all([
    legalDocumentsRequest(),
    consentPolicyRequest(),
    consentStatusRequest().catch(() => null),
  ])

  const documents = buildConsentDocuments(registry.documents)
  if (policy.version) documents.policy = policy.version

  await acceptConsentRequest({
    cookie: current?.status?.cookie ?? false,
    personalData: true,
    marketing: current?.status?.marketing ?? false,
    policyVersion: policy.version,
    documents,
    source: 'register',
  })
  await queryClient.invalidateQueries({ queryKey: legalKeys.consent })
}

const onSubmit = handleSubmit(async (values) => {
  try {
    await signUp(values)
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
    return
  }

  try {
    await recordRegistrationConsents()
  } catch {
    toast.add({
      severity: 'warning',
      summary: 'Аккаунт создан',
      detail: 'Не удалось зафиксировать принятые версии документов. Подтвердите согласие в баннере.',
      life: 8000,
    })
  }

  await router.push({ name: ROUTE_CHAT })
})
</script>

<style scoped lang="scss">
@use './auth-form' as form;

.auth-form {
  @include form.auth-form($fields-gap: 1.15rem, $submit-margin-top: 2.8rem);
}

.register-consents {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;

  &__option {
    display: flex;
    align-items: flex-start;
    gap: 0.5rem;
    color: var(--color-text-02);
    font-size: 0.8rem;
    line-height: 1.35;
    cursor: pointer;

    a {
      color: var(--color-link);
      text-underline-offset: 2px;
    }
  }

  &__error {
    margin: -0.15rem 0 0;
    color: var(--color-negative-text);
    font-size: 0.8rem;
  }

  &__cookie {
    margin: 0;
    font-size: 0.8rem;

    a {
      color: var(--color-link);
      text-underline-offset: 2px;
    }
  }
}
</style>