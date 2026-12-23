import { ref } from 'vue'
import { fetchRepairsExport } from '@/entities/repair'
import { downloadBlob } from '@/shared/lib'

/** Выгрузка документов в XLSX через `GET /api/table/repairs/export.xlsx`. */
export function useRepairsExport() {
  const isExporting = ref(false)

  async function exportRepairs(): Promise<void> {
    if (isExporting.value) return

    isExporting.value = true

    try {
      const blob = await fetchRepairsExport()
      const date = new Date().toISOString().slice(0, 10)

      downloadBlob(blob, `documents-${date}.xlsx`)
    } finally {
      isExporting.value = false
    }
  }

  return { isExporting, exportRepairs }
}
