import { queryOptions } from '@tanstack/vue-query'
import {
  consentPolicyRequest,
  consentStatusRequest,
  legalDocumentRequest,
  legalDocumentsRequest,
} from './legal-api'
import type {
  ConsentPolicy,
  ConsentStatus,
  LegalDocument,
  LegalDocumentsResponse,
} from '../model/types'
import { legalKeys } from '../model/constants'

/**
 * Статус согласия зависит от HttpOnly-cookie, поэтому кэш короткий:
 * после POST согласия инвалидируем его в мутации.
 */
export function consentStatusQueryOptions() {
  return queryOptions<ConsentStatus>({
    queryKey: legalKeys.consent,
    queryFn: consentStatusRequest,
    staleTime: 30_000,
    retry: 1,
  })
}

export function consentPolicyQueryOptions() {
  return queryOptions<ConsentPolicy>({
    queryKey: legalKeys.policy,
    queryFn: consentPolicyRequest,
    staleTime: 5 * 60_000,
    retry: 1,
  })
}

export function legalDocumentsQueryOptions() {
  return queryOptions<LegalDocumentsResponse>({
    queryKey: legalKeys.documents,
    queryFn: legalDocumentsRequest,
    staleTime: 5 * 60_000,
    retry: 1,
  })
}

export function legalDocumentQueryOptions(documentId: string) {
  return queryOptions<LegalDocument>({
    queryKey: legalKeys.document(documentId),
    queryFn: () => legalDocumentRequest(documentId),
    staleTime: 5 * 60_000,
    retry: 1,
  })
}
