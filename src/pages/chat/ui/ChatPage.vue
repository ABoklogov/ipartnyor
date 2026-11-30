<template>
  <PageContainer fill>
    <div class="chat-page">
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
import { ref } from 'vue'
import Button from 'primevue/button'
import {
  ChatComposer,
  ChatWindow,
  NewDialogConfirm,
  useChatDialog,
} from '@/features/chat'
import { PageContainer } from '@/shared/ui'

const { messages, isPending, canSave, send, save, reset } = useChatDialog()

const isNewDialogVisible = ref(false)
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

  min-height: 2.75rem;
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
    width: 2.75rem;
    min-width: 2.75rem;
    padding-inline: 0;

    :deep(.p-button-label) {
      display: none;
    }

    :deep(.p-button-icon) {
      margin: 0;
    }
  }
}
</style>
