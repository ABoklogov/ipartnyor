<template>
  <div class="private-layout">
    <Sidebar class="private-layout__sidebar" />
    <div class="private-layout__main">
      <AppHeader>
        <template #start>
          <span class="private-layout__page-title">{{ pageTitle }}</span>
        </template>
        <template #end>
          <span class="private-layout__user-name">{{ userName }}</span>
          <IconButton
            as="router-link"
            :to="{ name: ROUTE_POLICY_CONSENT }"
            class="private-layout__consent"
            icon="pi pi-shield"
            label="Настройки согласия"
          />
          <IconButton
            class="private-layout__logout"
            icon="pi pi-sign-out"
            label="Выйти"
            hover-color="var(--color-negative-text)"
            @click="logout"
          />
        </template>
      </AppHeader>
      <main class="private-layout__content">
        <router-view v-slot="{ Component }">
          <KeepAlive include="ChatPage">
            <component :is="Component" />
          </KeepAlive>
        </router-view>
      </main>
    </div>

    <MobileTabBar />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { Sidebar } from '@/widgets/sidebar'
import { AppHeader } from '@/widgets/app-header'
import MobileTabBar from './MobileTabBar.vue'
import { useProfileStore } from '@/entities/profile'
import { useAuthStore } from '@/entities/auth'
import { useLogout } from '@/features/auth'
import { IconButton } from '@/shared/ui'
import {
  PAGE_CHAT,
  PAGE_INVOICES,
  PAGE_DOCUMENTS,
  PAGE_PDF_FIXER,
  PAGE_STORAGE,
  ROUTE_CHAT,
  ROUTE_INVOICES,
  ROUTE_DOCUMENTS,
  ROUTE_PDF_FIXER,
  ROUTE_STORAGE,
  ROUTE_POLICY_CONSENT,
} from '@/shared/config'

const route = useRoute()

const pageTitles: Record<string, string> = {
  [ROUTE_CHAT]: PAGE_CHAT,
  [ROUTE_INVOICES]: PAGE_INVOICES,
  [ROUTE_DOCUMENTS]: PAGE_DOCUMENTS,
  [ROUTE_PDF_FIXER]: PAGE_PDF_FIXER,
  [ROUTE_STORAGE]: PAGE_STORAGE,
}

const pageTitle = computed(() => {
  const name = route.name as string | null
  return name ? pageTitles[name] ?? '' : ''
})

const userName = computed(
  () => useProfileStore().userName || useAuthStore().state.user?.email || '',
)

const logout = useLogout()
</script>

<style scoped lang="scss">
.private-layout {
  display: flex;
  height: 100vh;
  height: 100dvh;
  overflow: hidden;
  background: var(--color-base-01);
  color: var(--color-text-01);

  &__main {
    flex: 1;
    display: flex;
    flex-direction: column;
    min-width: 0;
    min-height: 0;
  }

  &__content {
    flex: 1;
    min-height: 0;
    overflow-y: auto;
  }

  &__page-title {
    min-width: 0;
    overflow: hidden;
    /* 16px при базовом 1rem = 14px */
    font-size: 1.1429rem;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  &__user-name {
    min-width: 0;
    overflow: hidden;
    color: var(--color-text-02);
    /* 14px */
    font-size: 1rem;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  /* Выход и настройки согласия в шапке нужны только там, где сайдбар скрыт. */
  &__logout,
  &__consent {
    display: none;
  }

  /* Мобильная версия: сайдбар скрыт, навигация — в нижних табах. */
  @media (max-width: 768px) {
    /* Ровно высота нижних табов; остальной отступ даёт PageContainer. */
    padding-bottom: calc(var(--app-control-height) + 1px + env(safe-area-inset-bottom));

    &__sidebar {
      display: none;
    }

    &__logout,
    &__consent {
      display: inline-flex;
      flex-shrink: 0;
    }
  }
}
</style>