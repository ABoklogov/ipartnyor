import { computed, ref } from 'vue'

const activeRequests = ref(0)

/** Глобальная загрузка: перекрывает интерфейс, пока счётчик больше нуля. */
export const isGlobalLoading = computed(() => activeRequests.value > 0)

export function startGlobalLoading(): void {
  activeRequests.value += 1
}

export function stopGlobalLoading(): void {
  activeRequests.value = Math.max(0, activeRequests.value - 1)
}
