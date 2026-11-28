<template>
  <RouterView />
  <GlobalSpinner />
  <Toast position="top-right" />
</template>

<script setup lang="ts">
import Toast from 'primevue/toast'
import { GlobalSpinner } from '@/shared/ui'
</script>
