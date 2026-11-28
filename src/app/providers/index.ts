import { VueQueryPlugin } from '@tanstack/vue-query'
import { createPinia } from 'pinia'
import PrimeVue from 'primevue/config'
import ToastService from 'primevue/toastservice'
import type { App } from 'vue'
import ipartnyorPreset from '@/app/theme/preset'
import { createPersistedState } from 'pinia-plugin-persistedstate'
import { queryClient } from './query-client'

export { queryClient } from './query-client'
export { restoreSession } from './session'

export function installAppProviders(app: App) {
  app.use(VueQueryPlugin, { queryClient })

  const pinia = createPinia()
  pinia.use(createPersistedState())
  app.use(pinia)

  app.use(PrimeVue, {
    theme: {
      preset: ipartnyorPreset,
      options: {
        darkModeSelector: '.dark',
        cssLayer: false,
      },
    },
  })

  app.use(ToastService)
}
