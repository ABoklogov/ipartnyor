<template>
  <aside
    v-if="isVisible"
    class="consent-banner"
    role="dialog"
    aria-live="polite"
    aria-label="Согласие на cookie и обработку персональных данных"
  >
    <div class="consent-banner__inner">
      <div class="consent-banner__copy">
        <p class="consent-banner__title">
          Cookie и персональные данные
        </p>
        <p class="consent-banner__text">
          Мы используем технические cookie для работы сайта и, с вашего согласия,
          аналитические cookie. Для работы аккаунта необходимо согласие на обработку
          персональных данных; без него сайт недоступен. Отказ от необязательных
          cookie не ограничивает доступ к сайту.
        </p>
        <div class="consent-banner__links">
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
          <RouterLink :to="{ name: ROUTE_POLICY_CONSENT }">
            Настроить
          </RouterLink>
        </div>
      </div>

      <div class="consent-banner__options">
        <label class="consent-banner__option">
          <Checkbox
            v-model="personalData"
            binary
            input-id="consent-personal"
          />
          <span>Согласен на обработку персональных данных <b aria-hidden="true">*</b></span>
        </label>
        <label class="consent-banner__option">
          <Checkbox
            v-model="cookie"
            binary
            input-id="consent-cookie"
          />
          <span>Аналитические cookie</span>
        </label>
        <label class="consent-banner__option">
          <Checkbox
            v-model="marketing"
            binary
            input-id="consent-marketing"
          />
          <span>Информационные сообщения</span>
        </label>
      </div>

      <div class="consent-banner__actions">
        <Button
          class="consent-banner__button consent-banner__button--outlined"
          label="Только необходимые"
          severity="secondary"
          outlined
          :disabled="!personalData || isPending"
          @click="acceptNecessary"
        />
        <Button
          class="consent-banner__button consent-banner__button--primary"
          label="Принять все"
          :disabled="!personalData || isPending"
          :loading="isPending"
          @click="acceptSelected"
        />
      </div>
    </div>
  </aside>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useQuery } from '@tanstack/vue-query'
import Button from 'primevue/button'
import Checkbox from 'primevue/checkbox'
import {
  buildConsentDocuments,
  consentPolicyQueryOptions,
  consentStatusQueryOptions,
  isConsentOutdated,
  legalDocumentsQueryOptions,
} from '@/entities/legal'
import {
  ROUTE_POLICY_CONFIDENTIALITY,
  ROUTE_POLICY_CONSENT,
  ROUTE_POLICY_COOKIES,
  ROUTE_POLICY_OFFER,
  ROUTE_POLICY_PERSONAL_DATA,
} from '@/shared/config'
import { useAcceptConsentMutation } from '../model/use-consent'

const cookie = ref(false)
const personalData = ref(false)
const marketing = ref(false)
const dismissed = ref(false)

const { data: status, isSuccess: statusReady } = useQuery(consentStatusQueryOptions())
const { data: policy, isSuccess: policyReady } = useQuery(consentPolicyQueryOptions())
const { data: legalDocuments, isSuccess: legalReady } = useQuery(legalDocumentsQueryOptions())
const { mutateAsync: acceptConsent, isPending } = useAcceptConsentMutation()

const documentVersions = computed(() => {
  const versions = buildConsentDocuments(legalDocuments.value?.documents)
  if (policy.value?.version) versions.policy = policy.value.version
  return versions
})

const isVisible = computed(() => {
  if (
    dismissed.value
    || !statusReady.value
    || !policyReady.value
    || !legalReady.value
    || !policy.value
  ) {
    return false
  }

  return isConsentOutdated(status.value, documentVersions.value, policy.value.version)
})

function payload(flags: { cookie: boolean; personalData: boolean; marketing: boolean }) {
  return {
    ...flags,
    policyVersion: policy.value?.version ?? '',
    documents: documentVersions.value,
    source: 'banner',
  }
}

async function submit(flags: { cookie: boolean; personalData: boolean; marketing: boolean }) {
  try {
    await acceptConsent(payload(flags))
    dismissed.value = true
  } catch {
    // Баннер остаётся на месте — пользователь может повторить попытку.
  }
}

function acceptSelected(): void {
  if (!personalData.value) return
  void submit({
    cookie: cookie.value,
    personalData: true,
    marketing: marketing.value,
  })
}

function acceptNecessary(): void {
  if (!personalData.value) return
  void submit({ cookie: false, personalData: true, marketing: false })
}
</script>

<style scoped lang="scss">
@use '@/shared/styles/button' as button;
@use '@/shared/styles/focus' as focus;

.consent-banner {
  position: fixed;
  right: 1rem;
  bottom: 1rem;
  left: 1rem;
  z-index: 100;
  display: flex;
  justify-content: center;
  pointer-events: none;

  &__inner {
    width: min(64rem, 100%);
    max-height: min(80dvh, 36rem);
    padding: 1rem 1.25rem;
    overflow-y: auto;
    color: var(--color-text-01);
    background: var(--color-base-02);
    border: 1px solid var(--color-base-03);
    border-radius: 0.75rem;
    box-shadow: 0 1rem 3rem rgb(0 0 0 / 35%);
    pointer-events: auto;
  }

  &__title {
    margin: 0 0 0.35rem;
    font-size: 1rem;
    font-weight: 600;
  }

  &__text {
    max-width: 52rem;
    margin: 0;
    color: var(--color-text-02);
    font-size: 0.9rem;
    line-height: 1.45;
  }

  &__links {
    display: flex;
    flex-wrap: wrap;
    gap: 0.35rem 1rem;
    margin-top: 0.5rem;
    font-size: 0.9rem;

    a {
      color: var(--color-link);
      border-radius: 0.3rem;
      text-underline-offset: 2px;
    }

    a:focus-visible {
      @include focus.focus-ring;
    }
  }

  &__options {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem 1.5rem;
    margin: 0.85rem 0;
  }

  &__option {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    font-size: 0.9rem;
    cursor: pointer;

    b {
      color: var(--color-negative-text);
    }
  }

  &__actions {
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-end;
    gap: 0.5rem;
  }

  &__button--outlined {
    @include button.outlined-white;
  }

  &__button--primary {
    @include button.button-base;
    @include button.primary-button;
  }

  @media (max-width: 768px) {
    right: 0.5rem;
    bottom: calc(var(--app-control-height) + 1px + env(safe-area-inset-bottom) + 0.5rem);
    left: 0.5rem;

    &__inner {
      padding: 0.9rem;
    }

    &__actions {
      .p-button {
        flex: 1;
      }
    }
  }
}
</style>
