<script setup>
import { watch, onUnmounted } from 'vue'
import { AlertTriangle, X } from 'lucide-vue-next'

const props = defineProps({
  task: {
    type: Object,
    default: null,
  },
})

const emit = defineEmits(['cancel', 'confirm'])

function handleKeydown(event) {
  if (event.key === 'Escape') {
    emit('cancel')
  }
}

watch(
  () => Boolean(props.task),
  (isOpen) => {
    if (isOpen) {
      window.addEventListener('keydown', handleKeydown)
    } else {
      window.removeEventListener('keydown', handleKeydown)
    }
  },
  { immediate: true }
)

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <div
    v-if="task"
    class="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
    role="dialog"
    aria-modal="true"
    aria-labelledby="vue-delete-title"
    @click.self="emit('cancel')"
  >
    <div
      class="w-full max-w-md rounded-xl border border-slate-200 bg-white shadow-xl"
      @click.stop
    >
      <div class="flex items-start justify-between gap-3 px-6 pt-5">
        <div class="flex items-start gap-3">
          <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-rose-50 text-rose-600">
            <AlertTriangle class="h-5 w-5" />
          </div>
          <div>
            <h2 id="vue-delete-title" class="text-base font-semibold text-slate-900">
              Delete task?
            </h2>
            <p class="mt-1 text-sm text-slate-600">
              Are you sure you want to delete
              <span class="font-medium text-slate-900">"{{ task.title }}"</span>?
              This action cannot be undone.
            </p>
          </div>
        </div>

        <button
          type="button"
          aria-label="Close confirmation dialog"
          class="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
          @click="emit('cancel')"
        >
          <X class="h-5 w-5" />
        </button>
      </div>

      <div class="mt-6 flex items-center justify-end gap-2 border-t border-slate-200 px-6 py-4">
        <button
          type="button"
          class="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          @click="emit('cancel')"
        >
          Cancel
        </button>
        <button
          type="button"
          class="rounded-lg bg-rose-600 px-4 py-2 text-sm font-medium text-white hover:bg-rose-700 focus:outline-none focus:ring-2 focus:ring-rose-500/30"
          @click="emit('confirm')"
        >
          Delete task
        </button>
      </div>
    </div>
  </div>
</template>
