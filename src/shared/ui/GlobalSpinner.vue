<template>
  <Transition name="global-spinner">
    <div
      v-if="isGlobalLoading"
      class="global-spinner"
    >
      <LoadingSpinner />
    </div>
  </Transition>
</template>

<script setup lang="ts">
import LoadingSpinner from './LoadingSpinner.vue'
import { isGlobalLoading } from '../lib/global-loading'
</script>

<style scoped lang="scss">
.global-spinner {
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgb(16 15 20 / 55%);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
}

.global-spinner-enter-active,
.global-spinner-leave-active {
  transition: opacity 0.15s ease;
}

.global-spinner-enter-from,
.global-spinner-leave-to {
  opacity: 0;
}
</style>
