import { queryOptions } from '@tanstack/vue-query'
import { fetchInvoices } from './invoice-api'
import type { InvoiceRow } from '../model/types'

export const invoiceKeys = {
  all: ['invoices'] as const,
  list: ['invoices', 'list'] as const,
}

export function invoicesQueryOptions() {
  return queryOptions<InvoiceRow[]>({
    queryKey: invoiceKeys.list,
    queryFn: fetchInvoices,
    staleTime: 30_000,
  })
}
