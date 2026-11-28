import MarkdownIt from 'markdown-it'

const md = new MarkdownIt({
  html: false,
  linkify: true,
  breaks: true,
})

/**
 * Markdown → plain text для txt-файла: убирает заголовки, жирный/курсив,
 * code-фенсы и разметку ссылок, сохраняя абзацы и списки.
 */
export function markdownToPlainText(markdown: string): string {
  const tokens = md.parse(markdown, {})
  const lines: string[] = []
  const listStack: Array<{ ordered: boolean; index: number }> = []
  const linkStack: string[] = []

  let current = ''
  let pendingPrefix = ''
  let needBlankLine = false

  const pushLine = (text: string): void => {
    if (!text.trim()) return
    if (needBlankLine && lines.length) lines.push('')
    lines.push(text.trim())
    needBlankLine = false
  }

  const flush = (): void => {
    pushLine(current)
    current = ''
  }

  const endBlock = (): void => {
    flush()
    needBlankLine = true
  }

  const renderInline = (children: NonNullable<(typeof tokens)[number]['children']>): void => {
    if (pendingPrefix) {
      current += pendingPrefix
      pendingPrefix = ''
    }

    for (const child of children) {
      switch (child.type) {
        case 'text':
        case 'code_inline':
          current += child.content
          break
        case 'softbreak':
          current += ' '
          break
        case 'hardbreak':
          flush()
          break
        case 'image':
          current += child.content || String(child.attrGet('alt') ?? '')
          break
        case 'link_open':
          linkStack.push(String(child.attrGet('href') ?? ''))
          break
        case 'link_close': {
          const href = linkStack.pop()
          if (href) current += ` (${href})`
          break
        }
        default:
          break
      }
    }
  }

  for (const token of tokens) {
    switch (token.type) {
      case 'inline':
        if (token.children) renderInline(token.children)
        break
      case 'paragraph_close':
      case 'heading_close':
      case 'blockquote_close':
        endBlock()
        break
      case 'heading_open':
      case 'paragraph_open':
      case 'blockquote_open':
        flush()
        break
      case 'bullet_list_open':
        listStack.push({ ordered: false, index: 0 })
        break
      case 'ordered_list_open':
        listStack.push({ ordered: true, index: Number(token.attrGet('start') ?? 1) })
        break
      case 'bullet_list_close':
      case 'ordered_list_close':
        listStack.pop()
        needBlankLine = true
        break
      case 'list_item_open': {
        flush()
        const level = Math.max(0, listStack.length - 1)
        const item = listStack[level]
        const marker = item?.ordered ? `${item.index}. ` : '- '

        if (item?.ordered) item.index += 1
        pendingPrefix = `${'  '.repeat(level)}${marker}`
        break
      }
      case 'list_item_close':
        flush()
        needBlankLine = false
        break
      case 'fence':
      case 'code_block':
        flush()
        pushLine(token.content.replace(/\n$/, ''))
        needBlankLine = true
        break
      case 'hr':
        endBlock()
        lines.push('---')
        needBlankLine = true
        break
      default:
        break
    }
  }

  flush()

  return lines
    .join('\n')
    .replace(/<\/?[a-z][^>]*>/gi, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
}
