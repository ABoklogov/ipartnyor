<template>
  <LegalShell>
    <section class="consent-settings">
      <p class="consent-settings__eyebrow">
        Правовая информация
      </p>
      <h1 class="consent-settings__title">
        Настройки согласия
      </h1>
      <p class="consent-settings__lead">
        Здесь можно изменить состав согласий или отозвать их. Отзыв вступает в силу
        сразу и фиксируется в журнале согласий.
      </p>

      <div class="consent-settings__documents">
        <RouterLink :to="{ name: ROUTE_POLICY_PERSONAL_DATA }">
          Политика обработки ПДн
        </RouterLink>
        <RouterLink :to="{ name: ROUTE_POLICY_COOKIES }">
          Использование cookie
        </RouterLink>
        <RouterLink :to="{ name: ROUTE_POLICY_OFFER }">
          Публичная оферта
        </RouterLink>
        <RouterLink :to="{ name: ROUTE_POLICY_CONFIDENTIALITY }">
          Соглашение о конфиденциальности
        </RouterLink>
      </div>

      <div
        v-if="isLoading || isLegalLoading || isPolicyLoading"
        class="consent-settings__state consent-settings__state--loading"
      >
        <LoadingSpinner label="Загружаем статус согласия" />
      </div>

      <p
        v-else-if="isError || isLegalError || isPolicyError"
        class="consent-settings__state"
      >
        Не удалось загрузить статус согласия. Попробуйте обновить страницу позже.
      </p>

      <template v-else>
        <div class="consent-settings__status">
          <span
            class="consent-settings__dot"
            :class="{ 'consent-settings__dot--active': hasPersonalConsent }"
            aria-hidden="true"
          />
          <span v-if="hasPersonalConsent">
            Согласие на обработку персональных данных действует.
          </span>
          <span v-else>
            Согласие на обработку персональных данных не дано или отозвано.
          </span>
        </div>

        <p
          v-if="documentsMismatch"
          class="consent-settings__notice"
        >
          Опубликована новая версия документов. Подтвердите согласие заново.
        </p>

        <div class="consent-settings__options">
          <label class="consent-settings__option">
            <Checkbox
              v-model="cookie"
              binary
              input-id="settings-cookie"
            />
            <span>
              Аналитические cookie.
              <RouterLink :to="{ name: ROUTE_POLICY_COOKIES }">
                Подробнее
              </RouterLink>
            </span>
          </label>

          <label class="consent-settings__option">
            <Checkbox
              v-model="personalData"
              binary
              input-id="settings-personal"
            />
            <span>
              Обработка персональных данных <b aria-hidden="true">*</b>.
              <RouterLink :to="{ name: ROUTE_POLICY_PERSONAL_DATA }">
                Политика
              </RouterLink>
            </span>
          </label>

          <label class="consent-settings__option">
            <Checkbox
              v-model="marketing"
              binary
              input-id="settings-marketing"
            />
            <span>Информационные сообщения.</span>
          </label>
        </div>

        <div class="consent-settings__actions">
          <Button
            class="consent-settings__button consent-settings__button--primary"
            label="Сохранить настройки"
            :disabled="!personalData || !isLegalReady || !isPolicyReady || isPending"
            :loading="isPending"
            @click="save"
          />
          <Button
            class="consent-settings__button consent-settings__button--danger"
            label="Отозвать согласие"
            severity="danger"
            :disabled="!hasPersonalConsent || isWithdrawing"
            @click="isWithdrawDialogVisible = true"
          />
        </div>
      </template>
    </section>

    <AppDialog
      v-model:visible="isWithdrawDialogVisible"
      title="Отозвать согласие?"
      @update:visible="isWithdrawDialogVisible = $event"
    >
      <EmptyState
        variant="inline"
        tone="negative"
        icon="pi pi-exclamation-triangle"
        description="Аналитические cookie будут отключены, а согласие на обработку персональных данных — отозвано. Баннер согласий появится снова."
      />

      <template #footer>
        <Button
          class="consent-settings__button consent-settings__button--outlined"
          label="Отмена"
          severity="secondary"
          outlined
          @click="isWithdrawDialogVisible = false"
        />
        <Button
          class="consent-settings__button consent-settings__button--danger"
          label="Отозвать"
          severity="danger"
          :loading="isWithdrawing"
          @click="withdraw"
        />
      </template>
    </AppDialog>
  </LegalShell>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useQuery } from '@tanstack/vue-query'
import Button from 'primevue/button'
import Checkbox from 'primevue/checkbox'
import { useToast } from 'primevue/usetoast'
import {
  buildConsentDocuments,
  consentPolicyQueryOptions,
  consentStatusQueryOptions,
  isConsentOutdated,
  legalDocumentsQueryOptions,
} from '@/entities/legal'
import {
  useAcceptConsentMutation,
  useWithdrawConsentMutation,
} from '@/features/consent'
import { AppDialog, EmptyState, LoadingSpinner } from '@/shared/ui'
import {
  ROUTE_POLICY_CONFIDENTIALITY,
  ROUTE_POLICY_COOKIES,
  ROUTE_POLICY_OFFER,
  ROUTE_POLICY_PERSONAL_DATA,
} from '@/shared/config'
import LegalShell from './LegalShell.vue'

const toast = useToast()

const cookie = ref(false)
const personalData = ref(false)
const marketing = ref(false)
const isWithdrawDialogVisible = ref(false)

const {
  data: status,
  isLoading,
  isError,
} = useQuery(consentStatusQueryOptions())
const {
  data: policy,
  isLoading: isPolicyLoading,
  isError: isPolicyError,
  isSuccess: isPolicyReady,
} = useQuery(consentPolicyQueryOptions())
const {
  data: legalDocuments,
  isLoading: isLegalLoading,
  isError: isLegalError,
  isSuccess: isLegalReady,
} = useQuery(legalDocumentsQueryOptions())
const { mutateAsync: acceptConsent, isPending } = useAcceptConsentMutation()
const { mutateAsync: withdrawConsent, isPending: isWithdrawing } = useWithdrawConsentMutation()

const documentVersions = computed(() => {
  const versions = buildConsentDocuments(legalDocuments.value?.documents)
  if (policy.value?.version) versions.policy = policy.value.version
  return versions
})
const hasPersonalConsent = computed(() => Boolean(status.value?.status?.personalData))
const documentsMismatch = computed(() =>
  Boolean(
    hasPersonalConsent.value
    && policy.value
    && isLegalReady.value
    && isConsentOutdated(status.value, documentVersions.value, policy.value.version),
  ),
)

watch(
  status,
  (value) => {
    cookie.value = Boolean(value?.status?.cookie)
    personalData.value = Boolean(value?.status?.personalData)
    marketing.value = Boolean(value?.status?.marketing)
  },
  { immediate: true },
)

async function save(): Promise<void> {
  if (!personalData.value) return

  try {
    await acceptConsent({
      cookie: cookie.value,
      personalData: personalData.value,
      marketing: marketing.value,
      policyVersion: policy.value?.version ?? '',
      documents: documentVersions.value,
      source: 'settings',
    })
    toast.add({
      severity: 'success',
      summary: 'Настройки сохранены',
      detail: 'Состав согласий обновлён.',
      life: 4000,
    })
  } catch {
    toast.add({
      severity: 'error',
      summary: 'Не удалось сохранить',
      detail: 'Попробуйте ещё раз позже.',
      life: 5000,
    })
  }
}

async function withdraw(): Promise<void> {
  try {
    await withdrawConsent({
      cookie: true,
      personalData: true,
      marketing: true,
      source: 'settings',
    })
    isWithdrawDialogVisible.value = false
    toast.add({
      severity: 'success',
      summary: 'Согласие отозвано',
      detail: 'Аналитические cookie отключены.',
      life: 4000,
    })
  } catch {
    toast.add({
      severity: 'error',
      summary: 'Не удалось отозвать согласие',
      detail: 'Попробуйте ещё раз позже.',
      life: 5000,
    })
  }
}
</script>

<style scoped lang="scss">
@use '@/shared/styles/button' as button;
@use '@/shared/styles/focus' as focus;

.consent-settings {
  &__eyebrow {
    margin: 0 0 0.4rem;
    color: var(--color-text-03);
    font-size: 0.8rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }

  &__title {
    margin: 0;
    font-size: clamp(1.5rem, 3vw, 2rem);
    font-weight: 600;
    line-height: 1.2;
  }

  &__lead {
    max-width: 42rem;
    margin: 0.75rem 0 1.5rem;
    color: var(--color-text-02);
    line-height: 1.5;
  }

  &__documents {
    display: flex;
    flex-wrap: wrap;
    gap: 0.35rem 1rem;
    margin: 0 0 1.5rem;
    font-size: 0.9rem;

    a {
      color: var(--color-link);
      text-underline-offset: 2px;
    }
  }

  &__status {
    display: flex;
    align-items: center;
    gap: 0.6rem;
    padding: 0.9rem 1rem;
    background: var(--color-base-02);
    border: 1px solid var(--color-base-03);
    border-radius: 0.65rem;
  }

  &__dot {
    flex-shrink: 0;
    width: 0.55rem;
    height: 0.55rem;
    background: var(--color-text-03);
    border-radius: 50%;

    &--active {
      background: var(--color-primary);
    }
  }

  &__notice {
    margin: 0.75rem 0 0;
    color: var(--color-negative-text);
    font-size: 0.9rem;
  }

  &__options {
    display: flex;
    flex-direction: column;
    gap: 0.9rem;
    margin: 1.5rem 0;
  }

  &__option {
    display: flex;
    align-items: flex-start;
    gap: 0.55rem;
    line-height: 1.45;
    cursor: pointer;

    b {
      color: var(--color-negative-text);
    }

    a {
      color: var(--color-link);
      text-underline-offset: 2px;

      &:focus-visible {
        @include focus.focus-ring;
      }
    }
  }

  &__actions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem;
  }

  &__button--primary {
    @include button.button-base;
    @include button.primary-button;
  }

  &__button--outlined {
    @include button.outlined-white;
  }

  &__button--danger {
    @include button.danger-button;
  }

  &__state {
    color: var(--color-text-02);
  }

  &__state--loading {
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 50vh;
  }
}
</style>
