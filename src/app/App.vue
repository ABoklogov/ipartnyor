<template>
  <RouterView />
  <GlobalSpinner />
  <ConsentBanner />
  <Toast position="top-right" />
</template>

<script setup lang="ts">
import Toast from 'primevue/toast'
import { ConsentBanner } from '@/features/consent'
import { GlobalSpinner } from '@/shared/ui'
</script>
