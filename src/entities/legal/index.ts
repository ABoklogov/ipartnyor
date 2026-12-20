export {
  consentStatusRequest,
  consentPolicyRequest,
  acceptConsentRequest,
  withdrawConsentRequest,
  legalDocumentsRequest,
  legalDocumentRequest,
} from './api/legal-api'
export { legalKeys } from './model/constants'
export {
  CONSENT_VERSION_DOCUMENTS,
  buildConsentDocuments,
  isConsentOutdated,
} from './model/consent-documents'
export {
  consentStatusQueryOptions,
  consentPolicyQueryOptions,
  legalDocumentsQueryOptions,
  legalDocumentQueryOptions,
} from './api/legal-queries'
export type {
  ConsentFlags,
  ConsentStatus,
  ConsentPolicy,
  ConsentPolicyText,
  ConsentPayload,
  ConsentAcceptResult,
  ConsentWithdrawPayload,
  ConsentWithdrawResult,
  LegalDocumentSummary,
  LegalDocumentsResponse,
  LegalDocument,
} from './model/types'
