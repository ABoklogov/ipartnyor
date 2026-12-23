import { API_ENDPOINTS, apiClient } from '@/shared/api'
import type { RepairRow } from '../model/types'

export async function fetchRepairs(): Promise<RepairRow[]> {
  const { data } = await apiClient.get<RepairRow[]>(API_ENDPOINTS.repairs.list)
  return data
}

export async function uploadRepair(file: File): Promise<unknown> {
  const formData = new FormData()
  formData.append('file', file)

  const { data } = await apiClient.post<unknown>(API_ENDPOINTS.repairs.upload, formData, {
    timeout: 120_000,
  })

  return data
}

export async function fetchRepairsExport(): Promise<Blob> {
  const { data } = await apiClient.get<Blob>(API_ENDPOINTS.repairs.export, {
    responseType: 'blob',
    timeout: 120_000,
  })

  return data
}
