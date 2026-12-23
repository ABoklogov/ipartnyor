import { queryOptions } from '@tanstack/vue-query'
import { fetchSamples } from './sample-api'
import type { Sample } from '../model/types'

export const sampleKeys = {
  all: ['samples'] as const,
  list: ['samples', 'list'] as const,
}

export function samplesQueryOptions() {
  return queryOptions<Sample[]>({
    queryKey: sampleKeys.list,
    queryFn: fetchSamples,
    staleTime: 30_000,
    retry: 1,
  })
}
