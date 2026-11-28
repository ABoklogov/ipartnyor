<template>
  <div
    class="markdown"
    v-html="html"
  />
</template>

<script setup lang="ts">
import { computed } from 'vue'
import MarkdownIt from 'markdown-it'

const props = defineProps<{
  text: string
}>()

const md = new MarkdownIt({
  // Сырой HTML из ответа LLM не рендерим — только markdown.
  html: false,
  linkify: true,
  breaks: true,
})

const defaultLinkOpen = md.renderer.rules.link_open
  ?? ((tokens, idx, options, _env, self) => self.renderToken(tokens, idx, options))

md.renderer.rules.link_open = (tokens, idx, options, env, self) => {
  tokens[idx].attrSet('target', '_blank')
  tokens[idx].attrSet('rel', 'noopener noreferrer')
  return defaultLinkOpen(tokens, idx, options, env, self)
}

const html = computed(() => md.render(props.text))
</script>

<style scoped lang="scss">
.markdown {
  font-size: 0.95rem;
  line-height: 1.55;
  overflow-wrap: anywhere;

  :deep(> :first-child) {
    margin-top: 0;
  }

  :deep(> :last-child) {
    margin-bottom: 0;
  }

  :deep(p) {
    margin: 0.6em 0;
  }

  :deep(h1),
  :deep(h2),
  :deep(h3),
  :deep(h4) {
    margin: 1em 0 0.5em;
    font-weight: 600;
    line-height: 1.25;
  }

  :deep(h1) {
    font-size: 1.3rem;
  }

  :deep(h2) {
    font-size: 1.15rem;
  }

  :deep(h3) {
    font-size: 1rem;
  }

  :deep(ul),
  :deep(ol) {
    margin: 0.6em 0;
    padding-left: 1.4em;
  }

  :deep(li) {
    margin: 0.25em 0;
  }

  :deep(a) {
    color: var(--color-link);
    text-decoration: underline;
    text-underline-offset: 2px;
  }

  :deep(code) {
    padding: 0.1em 0.35em;
    background: var(--color-base-03);
    border-radius: 0.25rem;
    font-size: 0.85em;
  }

  :deep(pre) {
    padding: 0.75rem 1rem;
    overflow-x: auto;
    background: var(--color-base-02);
    border: 1px solid var(--color-base-03);
    border-radius: 0.5rem;
  }

  :deep(pre code) {
    padding: 0;
    background: none;
  }

  :deep(blockquote) {
    margin: 0.6em 0;
    padding-left: 0.9rem;
    color: var(--color-text-02);
    border-left: 3px solid var(--color-base-03);
  }

  :deep(table) {
    width: 100%;
    border-collapse: collapse;
  }

  :deep(th),
  :deep(td) {
    padding: 0.35rem 0.5rem;
    border: 1px solid var(--color-base-03);
    text-align: left;
  }

  :deep(hr) {
    margin: 1em 0;
    border: 0;
    border-top: 1px solid var(--color-base-03);
  }
}
</style>
