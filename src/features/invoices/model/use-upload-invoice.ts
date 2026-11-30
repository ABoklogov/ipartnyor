import { useMutation, useQueryClient } from '@tanstack/vue-query'
import { invoiceKeys, uploadInvoice } from '@/entities/invoice'

/** Загрузка файла в обработку; после успеха обновляем таблицу счетов. */
export function useUploadInvoiceMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: uploadInvoice,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: invoiceKeys.all }),
  })
}
