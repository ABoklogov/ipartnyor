<template>
  <PageContainer fill>
    <div
      class="chat-page"
      :class="{ 'chat-page--fullscreen': chatUi.isFullscreen }"
    >
      <div class="chat-page__toolbar">
        <Button
          class="chat-page__action chat-page__action--outlined"
          label="Новый диалог"
          aria-label="Новый диалог"
          icon="pi pi-plus"
          severity="secondary"
          outlined
          :disabled="!messages.length"
          @click="isNewDialogVisible = true"
        />
        <Button
          class="chat-page__action chat-page__action--primary"
          label="Сохранить диалог"
          aria-label="Сохранить диалог"
          icon="pi pi-download"
          :disabled="!canSave"
          @click="save"
        />
      </div>

      <ChatWindow
        class="chat-page__window"
        :messages="messages"
        :is-pending="isPending"
        :fullscreen="chatUi.isFullscreen"
        @toggle-fullscreen="chatUi.toggleFullscreen()"
      />

      <ChatComposer
        :disabled="isPending"
        @send="send"
      />

      <NewDialogConfirm
        v-model:visible="isNewDialogVisible"
        @confirm="reset"
      />
    </div>
  </PageContainer>
</template>

<script setup lang="ts">
import { onDeactivated, ref } from 'vue'
import Button from 'primevue/button'
import {
  ChatComposer,
  ChatWindow,
  NewDialogConfirm,
  useChatDialog,
  useChatUiStore,
} from '@/features/chat'
import { PageContainer } from '@/shared/ui'

defineOptions({
  name: 'ChatPage',
})

const { messages, isPending, canSave, send, save, reset } = useChatDialog()

const chatUi = useChatUiStore()
const isNewDialogVisible = ref(false)

// При уходе на другую вкладку закрываем модалку, чтобы teleport не остался поверх страницы.
onDeactivated(() => {
  isNewDialogVisible.value = false
})
</script>

<style scoped lang="scss">
@use '@/shared/styles/button' as button;

.chat-page {
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: 0;
}

.chat-page__toolbar {
  display: flex;
  flex-shrink: 0;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 0.5rem;
  padding-bottom: 0.75rem;
}

.chat-page__action {
  --p-button-padding-y: 0.5rem;

  height: var(--app-control-height);
  min-height: var(--app-control-height);
}

.chat-page__action--outlined {
  @include button.outlined-white;

  &.p-button.p-button-outlined:disabled {
    opacity: 0.55;
    cursor: not-allowed;
  }
}

.chat-page__action--primary {
  @include button.primary-button;
}

.chat-page__window {
  flex: 1;
  min-height: 0;
}

/* На мобиле кнопки шапки — только иконки, 44×44. */
@media (max-width: 768px) {
  .chat-page__action {
    width: var(--app-control-height);
    min-width: var(--app-control-height);
    padding-inline: 0;

    :deep(.p-button-label) {
      display: none;
    }

    :deep(.p-button-icon) {
      margin: 0;
    }
  }
}

/* Полноэкранный чат поверх layout — на всех ширинах. */
.chat-page--fullscreen {
  position: fixed;
  inset: 0;
  z-index: 100;
  height: 100dvh;
  gap: 0.75rem;
  padding:
    calc(1rem + env(safe-area-inset-top))
    1rem
    calc(1rem + env(safe-area-inset-bottom));
  background: var(--color-base-01);
  animation: chat-page-expand 260ms cubic-bezier(0.2, 0.8, 0.2, 1);
}

@keyframes chat-page-expand {
  from {
    opacity: 0;
    transform: scale(0.94);
  }

  to {
    opacity: 1;
    transform: scale(1);
  }
}

@media (prefers-reduced-motion: reduce) {
  .chat-page--fullscreen {
    animation: none;
  }
}

.chat-page--fullscreen .chat-page__toolbar {
  display: none;
}

.chat-page--fullscreen .chat-page__window {
  border: 1px solid var(--color-base-03);
  border-radius: 0.75rem;
}

.chat-page--fullscreen :deep(.chat-composer) {
  padding: 0;
}
</style>
