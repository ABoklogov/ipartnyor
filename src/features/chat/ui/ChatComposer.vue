<template>
  <form
    class="chat-composer"
    @submit.prevent="onSubmit"
  >
    <div class="chat-composer__field">
      <label
        class="sr-only"
        for="chat-input"
      >Вопрос по документации</label>
      <Textarea
        id="chat-input"
        v-model="query"
        class="chat-composer__input"
        rows="1"
        auto-resize
        placeholder="Задайте вопрос по документации…"
        :disabled="disabled"
        @keydown.enter.exact.prevent="onSubmit"
      />
      <IconButton
        type="submit"
        class="chat-composer__send"
        icon="pi pi-send"
        label="Отправить вопрос"
        size="var(--app-control-height)"
        :disabled="!canSend"
      />
    </div>
  </form>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import Textarea from 'primevue/textarea'
import { IconButton } from '@/shared/ui'

const props = withDefaults(
  defineProps<{
    /** Пока идёт запрос, поле и кнопка блокируются. */
    disabled?: boolean
  }>(),
  {
    disabled: false,
  },
)

const emit = defineEmits<{
  send: [text: string]
}>()

const query = ref('')

const canSend = computed(() => query.value.trim().length > 0 && !props.disabled)

function onSubmit(): void {
  if (!canSend.value) return

  emit('send', query.value.trim())
  query.value = ''
}
</script>

<style scoped lang="scss">
@use '@/shared/styles/focus' as focus;

.chat-composer {
  flex-shrink: 0;
  width: 100%;
  padding-top: 0.75rem;
}

.chat-composer__field {
  position: relative;
  display: flex;
  width: 100%;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  clip-path: inset(50%);
}

.chat-composer__input {
  flex: 1;
  min-height: var(--app-control-height);
  max-height: 8rem;
  padding: 0.7rem 3.25rem 0.7rem 0.9rem;
  color: var(--color-text-01);
  font: inherit;
  font-size: 0.95rem;
  line-height: 1.4;
  background: var(--color-base-02);
  border: 1px solid var(--color-base-03);
  border-radius: 0.75rem;
  resize: none;
  transition: border-color 0.2s;

  &::placeholder {
    color: var(--color-text-03);
  }

  /* Как у инпутов форм: на hover только зелёная рамка. */
  &.p-textarea:enabled:hover {
    border-color: var(--color-primary);
  }

  &.p-textarea:focus-visible {
    border-color: var(--color-base-03);
    @include focus.focus-ring;
  }
}

/* Кнопка лежит поверх поля в правом нижнем углу. */
.chat-composer__send {
  position: absolute;
  right: 0;
  bottom: 0;
}
</style>
