import { API_ENDPOINTS, apiClient } from '@/shared/api'
import type {
  ConsentAcceptResult,
  ConsentPayload,
  ConsentPolicy,
  ConsentStatus,
  ConsentWithdrawPayload,
  ConsentWithdrawResult,
  LegalDocument,
  LegalDocumentsResponse,
} from '../model/types'

const LEGAL = API_ENDPOINTS.legal

export async function consentStatusRequest(): Promise<ConsentStatus> {
  const { data } = await apiClient.get<ConsentStatus>(LEGAL.consent)
  return data
}

export async function consentPolicyRequest(): Promise<ConsentPolicy> {
  const { data } = await apiClient.get<ConsentPolicy>(LEGAL.consentPolicy)
  return data
}

export async function acceptConsentRequest(payload: ConsentPayload): Promise<ConsentAcceptResult> {
  const { data } = await apiClient.post<ConsentAcceptResult>(LEGAL.consent, payload)
  return data
}

export async function withdrawConsentRequest(
  payload: ConsentWithdrawPayload,
): Promise<ConsentWithdrawResult> {
  const { data } = await apiClient.post<ConsentWithdrawResult>(
    LEGAL.consentWithdraw,
    payload,
  )
  return data
}

export async function legalDocumentsRequest(): Promise<LegalDocumentsResponse> {
  const { data } = await apiClient.get<LegalDocumentsResponse>(LEGAL.documents)
  return data
}

export async function legalDocumentRequest(documentId: string): Promise<LegalDocument> {
  const { data } = await apiClient.get<LegalDocument>(
    `${LEGAL.documents}/${encodeURIComponent(documentId)}`,
  )
  return data
}
