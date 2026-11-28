export interface ChatRequest {
  query: string
  user_id?: string | null
  thread_id?: string | null
}

export interface ChatDocument {
  file_name: string
  score: number
  project_name: string
}

export interface ChatChunk {
  text: string
  score: number
  chunk_index: number
}

export interface ChatRelevance {
  is_relevant: boolean
  max_score: number
  avg_score: number
  sufficiency: number
  should_answer: boolean
  reason: string
}

/** Ответ `POST /api/chat` (RAG + LLM). */
export interface ChatResponse {
  answer: string
  improved_answer: string | null
  documents: ChatDocument[]
  chunks: ChatChunk[]
  logic_score: number | null
  logic_issues: string[]
  warnings: string[]
  hallucinated_phrases: string[]
  forms: unknown
  relevance: ChatRelevance | null
}
