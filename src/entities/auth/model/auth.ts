import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import type { AuthState, AuthUser } from '../types'

export const useAuthStore = defineStore('auth', () => {
  const state = ref<AuthState>({
    user: null,
  })

  const isAuthenticated = computed(() => Boolean(state.value.user))

  function setUser(user: AuthUser) {
    state.value.user = user
  }

  function clear() {
    state.value.user = null
  }

  return { state, isAuthenticated, setUser, clear }
}, {
  persist: {
    pick: ['state'],
  },
})
