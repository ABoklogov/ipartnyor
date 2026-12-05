import { createApp } from 'vue'
import App from '@/app/App.vue'
import { installAppProviders, restoreSession } from '@/app/providers'
import { router } from '@/app/routing'
import '@/app/styles/index.css'
import '@/app/styles/theme.scss'
import '@/app/styles/buttons.scss'
import '@/app/styles/forms.scss'
import '@/app/styles/links.scss'
import 'primeicons/primeicons.css'

const app = createApp(App)

installAppProviders(app)

// Сессия живёт в httponly-cookie: восстанавливаем её до установки роутера,
// чтобы guard'ы не отправляли авторизованного пользователя на /login.
restoreSession().finally(() => {
  app.use(router)
  app.mount('#app')
})
