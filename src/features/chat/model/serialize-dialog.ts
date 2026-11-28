import { markdownToPlainText } from '@/shared/lib'
import type { ChatMessage } from './types'

const HEADER_SEPARATOR = '='.repeat(60)

export interface DialogFile {
  fileName: string
  content: string
}

function pad(value: number): string {
  return String(value).padStart(2, '0')
}

function formatTime(date: Date): string {
  return `${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`
}

function formatSavedAt(date: Date): string {
  return `${pad(date.getDate())}.${pad(date.getMonth() + 1)}.${date.getFullYear()}, ${formatTime(date)}`
}

function formatFileNamePart(date: Date): string {
  return [
    date.getFullYear(),
    pad(date.getMonth() + 1),
    pad(date.getDate()),
    pad(date.getHours()),
    pad(date.getMinutes()),
    pad(date.getSeconds()),
  ].join('-')
}

/**
 * Готовит txt-файл диалога: шапка, сообщения с временем, источники и фрагменты.
 * Формат совпадает с примером `dialog-YYYY-MM-DD-HH-mm-ss.txt`.
 */
export function serializeDialog(
  messages: ChatMessage[],
  options: { userEmail?: string; savedAt?: Date } = {},
): DialogFile {
  const savedAt = options.savedAt ?? new Date()
  const user = options.userEmail?.trim() || 'неизвестно'

  const lines: string[] = [
    'Диалог с ИИ-помощником по документам РЖД',
    `Сохранён: ${formatSavedAt(savedAt)}`,
    `Пользователь: ${user}`,
    HEADER_SEPARATOR,
    '',
  ]

  for (const message of messages) {
    const time = formatTime(message.createdAt)

    if (message.role === 'user') {
      lines.push(`[Вы] [${time}]:`, message.text.trim(), '')
      continue
    }

    lines.push(`[Ассистент] [${time}]:`, markdownToPlainText(message.text))

    const documents = message.response?.documents.slice(0, 5) ?? []
    if (documents.length) {
      lines.push('Источники:')
      documents.forEach((document, index) => {
        lines.push(`  ${index + 1}. ${document.file_name} (score: ${document.score.toFixed(3)})`)
      })
    }

    const chunks = message.response?.chunks.slice(0, 5) ?? []
    if (chunks.length) {
      lines.push('', 'Фрагменты:')
      chunks.forEach((chunk, index) => {
        lines.push(`#${index + 1} `, chunk.text)
        if (index < chunks.length - 1) lines.push('', '---', '')
      })
    }

    lines.push('')
  }

  return {
    fileName: `dialog-${formatFileNamePart(savedAt)}.txt`,
    content: `${lines.join('\n').trimEnd()}\n`,
  }
}
