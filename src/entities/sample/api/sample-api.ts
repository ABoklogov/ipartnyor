import { API_ENDPOINTS, apiClient } from '@/shared/api'
import type { Sample } from '../model/types'

export async function fetchSamples(): Promise<Sample[]> {
  const { data } = await apiClient.get<Sample[]>(API_ENDPOINTS.samples.list)
  return data
}
