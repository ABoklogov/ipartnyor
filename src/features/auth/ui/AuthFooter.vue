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
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import Button from 'primevue/button'
import { AUTH_FOOTER_LINKS } from '../model/footer-links'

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
