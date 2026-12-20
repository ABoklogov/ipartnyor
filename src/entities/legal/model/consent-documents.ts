import type { ConsentStatus, LegalDocumentSummary } from './types'

/**
 * Документы, изменение версии которых требует повторного согласия в баннере.
 * Версия оферты фиксируется при регистрации/заказе, но не пересобирает cookie-баннер.
 */
export const CONSENT_VERSION_DOCUMENTS = ['policy', 'cookie', 'agreement'] as const

/** Версии конкретных документов из реестра `/api/legal/documents`. */
export function buildConsentDocuments(
  documents: LegalDocumentSummary[] | undefined,
): Record<string, string> {
  return Object.fromEntries(
    (documents ?? [])
      .filter((document) => document.available)
      .map((document) => [document.id, document.version]),
  )
}

/** Нужно ли показать баннер: нет согласия или изменилась версия документа. */
export function isConsentOutdated(
  status: ConsentStatus | undefined,
  documentVersions: Record<string, string>,
  policyVersion?: string,
): boolean {
  if (!status?.status?.personalData) return true

  if (policyVersion && status.policyVersion !== policyVersion) return true

  return CONSENT_VERSION_DOCUMENTS.some((documentId) => {
    const version = documentVersions[documentId]
    return Boolean(version) && status.documents?.[documentId] !== version
  })
}
