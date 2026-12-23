/**
 * Относительные пути API. Префикс `/api` добавляет `apiClient` (baseURL).
 */
export const API_ENDPOINTS = {
  auth: {
    login: '/login',
    register: '/register',
    demoLogin: '/demo-login',
    requestTrial: '/request-trial',
    me: '/me',
    logout: '/logout',
  },
  chat: {
    ask: '/chat',
  },
  invoices: {
    list: '/table/invoices',
    upload: '/table/upload',
    export: '/table/export.xlsx',
  },
  pdf: {
    fix: '/pdf/fix',
  },
  samples: {
    list: '/samples',
  },
  repairs: {
    list: '/table/repairs',
    upload: '/table/repairs/upload',
    export: '/table/repairs/export.xlsx',
  },
  legal: {
    consent: '/consent',
    consentPolicy: '/consent/policy',
    consentWithdraw: '/consent/withdraw',
    documents: '/legal/documents',
  },
} as const
