<template>
  <div class="auth-form__footer">
    <span
      v-for="link in visibleLinks"
      :key="link.routeName"
    >
      {{ link.text }}
      <Button
        as="router-link"
        :to="{ name: link.routeName }"
        class="auth-form__link"
        link
        :label="link.label"
      />
    </span>

    <span class="auth-form__legal">
      <RouterLink :to="{ name: ROUTE_POLICY_PERSONAL_DATA }">Политика ПДн</RouterLink>
      <RouterLink :to="{ name: ROUTE_POLICY_COOKIES }">Cookie</RouterLink>
      <RouterLink :to="{ name: ROUTE_POLICY_OFFER }">Оферта</RouterLink>
      <RouterLink :to="{ name: ROUTE_POLICY_CONFIDENTIALITY }">Конфиденциальность</RouterLink>
      <RouterLink :to="{ name: ROUTE_POLICY_CONSENT }">Согласие</RouterLink>
    </span>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import Button from 'primevue/button'
import { AUTH_FOOTER_LINKS } from '../model/footer-links'
import {
  ROUTE_POLICY_CONFIDENTIALITY,
  ROUTE_POLICY_COOKIES,
  ROUTE_POLICY_CONSENT,
  ROUTE_POLICY_OFFER,
  ROUTE_POLICY_PERSONAL_DATA,
} from '@/shared/config'

const route = useRoute()

/** Ссылка на текущую страницу не показывается, чтобы не вести в себя же. */
const visibleLinks = computed(() =>
  AUTH_FOOTER_LINKS.filter((link) => link.routeName !== route.name),
)
</script>

<style scoped lang="scss">
@use '@/shared/styles/focus' as focus;
@use './auth-form' as form;

.auth-form__footer {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-top: 1.7rem;
  color: var(--color-text-02);
  font-size: 0.9rem;
  text-align: center;
}

.auth-form__legal {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.35rem 1rem;
  margin-top: 0.35rem;
  font-size: 0.8rem;

  a {
    color: var(--color-text-03);
    text-underline-offset: 2px;

    &:hover {
      color: var(--color-text-01);
    }

    &:focus-visible {
      @include focus.focus-ring;
    }
  }
}

.auth-form__link {
  --p-button-padding-x: 0;
  --p-button-padding-y: 0;

  font-size: inherit;
  font-weight: 400;
  text-decoration: none;

  &:focus-visible {
    @include focus.focus-ring;
  }
}
</style>
