/** Скачивает blob как файл средствами браузера. */
export function downloadBlob(blob: Blob, fileName: string): void {
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')

  link.href = url
  link.download = fileName
  document.body.append(link)
  link.click()
  link.remove()
  URL.revokeObjectURL(url)
}

/** Скачивает текст как файл. */
export function downloadTextFile(fileName: string, content: string): void {
  downloadBlob(new Blob([content], { type: 'text/plain;charset=utf-8' }), fileName)
}
