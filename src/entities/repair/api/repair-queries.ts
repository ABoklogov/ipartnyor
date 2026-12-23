import { queryOptions } from '@tanstack/vue-query'
import { fetchRepairs } from './repair-api'
import type { RepairRow } from '../model/types'

export const repairKeys = {
  all: ['repairs'] as const,
  list: ['repairs', 'list'] as const,
}

export function repairsQueryOptions() {
  return queryOptions<RepairRow[]>({
    queryKey: repairKeys.list,
    queryFn: fetchRepairs,
    staleTime: 30_000,
  })
}
