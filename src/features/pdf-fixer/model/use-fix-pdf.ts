import { ref } from 'vue'
import { fixPdf } from '@/entities/pdf'
import { downloadBlob } from '@/shared/lib'

/** Исправляет PDF и сразу скачивает результат под исходным именем. */
export function useFixPdf() {
  const isFixing = ref(false)

  async function fix(file: File) {
    if (isFixing.value) return null

    isFixing.value = true

    try {
      const result = await fixPdf(file)
      downloadBlob(result.blob, file.name)

      return result
    } finally {
      isFixing.value = false
    }
  }

  return { isFixing, fix }
}
