import {
  ROUTE_LOGIN,
  ROUTE_REGISTER,
  ROUTE_TRIAL,
  ROUTE_DEMO_LOGIN,
} from '@/shared/config'

export interface AuthFooterLink {
  text: string
  routeName: string
  label: string
}

/**
 * Единый набор ссылок под формами авторизации.
 * Одинаков на всех auth-страницах; ссылка на текущий маршрут скрывается в `AuthFooter`.
 */
export const AUTH_FOOTER_LINKS: AuthFooterLink[] = [
  { text: 'Нет аккаунта?', routeName: ROUTE_REGISTER, label: 'Создать аккаунт' },
  { text: 'Уже есть аккаунт?', routeName: ROUTE_LOGIN, label: 'Войти' },
  { text: 'Хотите посмотреть демо?', routeName: ROUTE_TRIAL, label: 'Получите доступ на 24 часа.' },
  { text: 'Есть код доступа?', routeName: ROUTE_DEMO_LOGIN, label: 'Войдите без почты.' },
]
