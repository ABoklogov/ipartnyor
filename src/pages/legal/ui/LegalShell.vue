<template>
  <div class="legal-shell">
    <header class="legal-shell__header">
      <RouterLink
        class="legal-shell__brand"
        to="/"
      >
        ipartnyor
      </RouterLink>
      <RouterLink
        class="legal-shell__account"
        :to="{ name: isAuthenticated ? ROUTE_CHAT : ROUTE_LOGIN }"
      >
        {{ isAuthenticated ? 'В кабинет' : 'Войти' }}
      </RouterLink>
    </header>

    <main class="legal-shell__main">
      <slot />
    </main>

    <footer class="legal-shell__footer">
      <nav
        class="legal-shell__nav"
        aria-label="Правовая информация"
      >
        <RouterLink :to="{ name: ROUTE_POLICY_PERSONAL_DATA }">
          Политика обработки ПДн
        </RouterLink>
        <RouterLink :to="{ name: ROUTE_POLICY_COOKIES }">
          Cookie
        </RouterLink>
        <RouterLink :to="{ name: ROUTE_POLICY_OFFER }">
          Оферта
        </RouterLink>
        <RouterLink :to="{ name: ROUTE_POLICY_CONFIDENTIALITY }">
          Конфиденциальность
        </RouterLink>
        <RouterLink :to="{ name: ROUTE_POLICY_CONSENT }">
          Настройки согласия
        </RouterLink>
      </nav>
      <p class="legal-shell__copyright">
        © {{ year }} ipartnyor
      </p>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useAuthStore } from '@/entities/auth'
import {
  ROUTE_CHAT,
  ROUTE_LOGIN,
  ROUTE_POLICY_CONFIDENTIALITY,
  ROUTE_POLICY_CONSENT,
  ROUTE_POLICY_COOKIES,
  ROUTE_POLICY_OFFER,
  ROUTE_POLICY_PERSONAL_DATA,
} from '@/shared/config'

const auth = useAuthStore()
const isAuthenticated = computed(() => auth.isAuthenticated)
const year = new Date().getFullYear()
</script>

<style scoped lang="scss">
@use '@/shared/styles/focus' as focus;

.legal-shell {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  min-height: 100dvh;
  color: var(--color-text-01);
  background: var(--color-base-01);

  &__header {
    position: sticky;
    top: 0;
    z-index: 10;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    width: 100%;
    max-width: 64rem;
    margin: 0 auto;
    padding: 1rem 1.5rem;
    background: var(--color-base-01);
    border-bottom: 1px solid var(--color-base-03);
  }

  &__brand {
    color: var(--color-text-01);
    font-size: 1.1429rem;
    font-weight: 600;
    letter-spacing: -0.02em;
    text-decoration: none;
  }

  &__account {
    color: var(--color-text-02);
    font-size: 0.95rem;
    text-decoration: none;

    &:hover {
      color: var(--color-text-01);
    }
  }

  &__brand,
  &__account,
  &__nav a {
    &:focus-visible {
      @include focus.focus-ring;
    }
  }

  &__main {
    flex: 1;
    width: 100%;
    max-width: 52rem;
    margin: 0 auto;
    padding: 2.5rem 1.5rem 4rem;
  }

  &__footer {
    width: 100%;
    max-width: 64rem;
    margin: 0 auto;
    padding: 1.5rem;
    border-top: 1px solid var(--color-base-03);
  }

  &__nav {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem 1.25rem;
    font-size: 0.9rem;

    a {
      color: var(--color-text-02);
      text-decoration: none;

      &:hover {
        color: var(--color-text-01);
      }
    }
  }

  &__copyright {
    margin: 0.75rem 0 0;
    color: var(--color-text-03);
    font-size: 0.85rem;
  }

  @media (max-width: 768px) {
    &__header {
      padding: 0.9rem 1rem;
    }

    &__main {
      padding: 1.75rem 1rem 3rem;
    }

    &__footer {
      padding: 1.25rem 1rem;
    }
  }
}

</style>
