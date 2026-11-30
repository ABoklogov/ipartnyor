import { ref } from 'vue'
import { defineStore } from 'pinia'

/** UI-состояние чата, которое переживает перезагрузку. */
export const useChatUiStore = defineStore('chat-ui', () => {
  const isFullscreen = ref(false)

  function setFullscreen(value: boolean): void {
    isFullscreen.value = value
  }

  function toggleFullscreen(): void {
    isFullscreen.value = !isFullscreen.value
  }

  return { isFullscreen, setFullscreen, toggleFullscreen }
}, {
  persist: {
    pick: ['isFullscreen'],
  },
})
