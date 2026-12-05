export interface ConsentFlags {
  cookie: boolean
  personalData: boolean
  marketing: boolean
}

export interface ConsentStatus {
  consentId: string | null
  status: ConsentFlags | null
  policyVersion?: string
  updatedAt?: string
  documents?: Record<string, string>
}

export interface ConsentPolicyText {
  title: string
  text: string
}

export interface ConsentPolicy {
  version: string
  cookie: ConsentPolicyText
  personalData: ConsentPolicyText
  marketing: ConsentPolicyText
}

export interface ConsentPayload extends ConsentFlags {
  policyVersion: string
  documents?: Record<string, string>
  source?: string
}

export interface ConsentAcceptResult {
  id: number
  consentId: string
  acceptedAt: string
  status: ConsentFlags
  policyVersion: string
  documents?: Record<string, string>
}

export interface ConsentWithdrawPayload extends ConsentFlags {
  source?: string
}

export interface ConsentWithdrawResult {
  id: number
  consentId: string
  withdrawnAt: string
  status: ConsentFlags
}

export interface LegalDocumentSummary {
  id: string
  title: string
  version: string
  url: string
  required: boolean
  available: boolean
  contentUrl: string
  contentType?: string
  updatedAt?: string
}

export interface LegalDocumentsResponse {
  version: string
  documents: LegalDocumentSummary[]
}

export interface LegalDocument {
  id: string
  version: string
  title: string
  content: string
  contentType: string
  updatedAt: string
  url: string
}
