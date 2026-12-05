<template>
  <nav
    class="mobile-tab-bar"
    aria-label="Разделы"
  >
    <RouterLink
      v-for="item in items"
      :key="item.name"
      :to="{ name: item.name }"
      class="mobile-tab-bar__item"
      :class="{ 'mobile-tab-bar__item--active': isActive(item.name) }"
    >
      <i
        :class="['pi', item.icon]"
        aria-hidden="true"
      />
      <span class="mobile-tab-bar__label">{{ item.label }}</span>
    </RouterLink>
  </nav>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router'
import {
  ROUTE_CHAT,
  ROUTE_INVOICES,
  ROUTE_DOCUMENTS,
  ROUTE_PDF_FIXER,
  ROUTE_STORAGE,
  ICON_CHAT,
  ICON_INVOICES,
  ICON_DOCUMENTS,
  ICON_PDF_FIXER,
  ICON_STORAGE,
} from '@/shared/config'

const route = useRoute()

const items = [
  { name: ROUTE_CHAT, label: 'Чат', icon: ICON_CHAT },
  { name: ROUTE_INVOICES, label: 'Счета', icon: ICON_INVOICES },
  { name: ROUTE_DOCUMENTS, label: 'Документы', icon: ICON_DOCUMENTS },
  { name: ROUTE_PDF_FIXER, label: 'PDF', icon: ICON_PDF_FIXER },
  { name: ROUTE_STORAGE, label: 'Файлы', icon: ICON_STORAGE },
]

function isActive(name: string): boolean {
  return route.name === name
}
</script>

<style scoped lang="scss">
@use '@/shared/styles/focus' as focus;

.mobile-tab-bar {
  position: fixed;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 20;
  display: none;
  background: var(--color-base-02);
  border-top: 1px solid var(--color-base-03);
  padding-bottom: env(safe-area-inset-bottom);
}

.mobile-tab-bar__item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.15rem;
  height: var(--app-control-height);
  padding: 0.1rem 0.25rem;
  color: var(--color-text-02);
  font-size: 0.8rem;
  line-height: 1.1;
  text-align: center;
  text-decoration: none;
  transition: color 0.2s;

  i {
    font-size: 1.25rem;
    transition: color 0.2s;
  }

  &:hover {
    color: var(--color-text-01);
  }

  &--active {
    color: var(--color-text-01);

    i {
      color: var(--color-primary);
    }
  }

  &:focus-visible {
    @include focus.focus-ring-inset(2px);
  }
}

.mobile-tab-bar__label {
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

@media (max-width: 768px) {
  .mobile-tab-bar {
    display: flex;
  }
}
</style>
