import { API_ENDPOINTS, apiClient } from '@/shared/api'
import type { PdfFixResult } from '../model/types'

function headerValue(value: unknown): string {
  if (Array.isArray(value)) return value.join(', ')

  return typeof value === 'string' ? value : ''
}

/** Отправляет PDF в rotation-Tesseract и возвращает исправленный файл. */
export async function fixPdf(file: File): Promise<PdfFixResult> {
  const formData = new FormData()
  formData.append('file', file)

  const response = await apiClient.post<Blob>(API_ENDPOINTS.pdf.fix, formData, {
    responseType: 'blob',
    timeout: 120_000,
  })

  return {
    blob: response.data,
    angle: headerValue(response.headers['x-rotation-angle']),
    confidence: headerValue(response.headers['x-rotation-confidence']),
  }
}
