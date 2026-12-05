/** Ключи кэша TanStack Query для сущности legal. */
export const legalKeys = {
  all: ['legal'] as const,
  consent: ['legal', 'consent'] as const,
  policy: ['legal', 'consent', 'policy'] as const,
  documents: ['legal', 'documents'] as const,
  document: (documentId: string) => ['legal', 'documents', documentId] as const,
}
