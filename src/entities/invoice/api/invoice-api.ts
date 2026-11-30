import { API_ENDPOINTS, apiClient } from '@/shared/api'
import type { InvoiceRow } from '../model/types'

/** Пути API счетов из общего реестра эндпоинтов. */
export const INVOICE_ENDPOINTS = API_ENDPOINTS.invoices

export async function fetchInvoices(): Promise<InvoiceRow[]> {
  const { data } = await apiClient.get<InvoiceRow[]>(INVOICE_ENDPOINTS.list)
  return data
}

/** Отправляет PDF/изображение в RST `/process`; результат сохраняется на бэкенде. */
export async function uploadInvoice(file: File): Promise<unknown> {
  const formData = new FormData()
  formData.append('file', file)

  const { data } = await apiClient.post<unknown>(INVOICE_ENDPOINTS.upload, formData, {
    timeout: 120_000,
  })

  return data
}

/** XLSX со всеми счетами (17 колонок) — отдаётся бэкендом. */
export async function fetchInvoicesExport(): Promise<Blob> {
  const { data } = await apiClient.get<Blob>(INVOICE_ENDPOINTS.export, {
    responseType: 'blob',
    timeout: 120_000,
  })

  return data
}
