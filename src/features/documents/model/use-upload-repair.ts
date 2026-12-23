import { useMutation, useQueryClient } from '@tanstack/vue-query'
import { repairKeys, uploadRepair } from '@/entities/repair'

/** Загрузка файла в обработку; после успеха обновляем таблицу документов. */
export function useUploadRepairMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: uploadRepair,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: repairKeys.all }),
  })
}
