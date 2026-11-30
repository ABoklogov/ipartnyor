import { ref } from 'vue'
import { fetchInvoicesExport } from '@/entities/invoice'
import { downloadBlob } from '@/shared/lib'

/** Выгрузка счетов в XLSX через бэкенд `GET /api/table/export.xlsx`. */
export function useInvoicesExport() {
  const isExporting = ref(false)

  async function exportInvoices(): Promise<void> {
    if (isExporting.value) return

    isExporting.value = true

    try {
      const blob = await fetchInvoicesExport()
      const date = new Date().toISOString().slice(0, 10)

      downloadBlob(blob, `invoices-${date}.xlsx`)
    } finally {
      isExporting.value = false
    }
  }

  return { isExporting, exportInvoices }
}
