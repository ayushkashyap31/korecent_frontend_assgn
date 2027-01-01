<script setup>
import { ref, watch } from 'vue'
import { X } from 'lucide-vue-next'
import { TASK_STATUSES } from '../data/mockTasks'

const props = defineProps({
  isOpen: {
    type: Boolean,
    required: true,
  },
  initialTask: {
    type: Object,
    default: null,
  },
})

const emit = defineEmits(['close', 'submit'])

const title = ref('')
const description = ref('')
const status = ref('Open')
const assignee = ref('')
const dueDate = ref('')
const error = ref('')

// Sync local form fields whenever the modal opens or target task changes
watch(
  () => [props.isOpen, props.initialTask],
  ([open, task]) => {
    if (!open) return
    error.value = ''
    if (task) {
      title.value = task.title
      description.value = task.description || ''
      status.value = task.status
      assignee.value = task.assignee
      dueDate.value = task.dueDate
    } else {
      title.value = ''
      description.value = ''
      status.value = 'Open'
      assignee.value = ''
      dueDate.value = ''
    }
  },
  { immediate: true }
)

function handleSubmit() {
  const trimmedTitle = title.value.trim()
  const trimmedAssignee = assignee.value.trim()

  if (!trimmedTitle || !trimmedAssignee || !dueDate.value) {
    error.value = 'Please fill in title, assignee, and due date.'
    return
  }

  emit('submit', {
    title: trimmedTitle,
    description: description.value.trim(),
    status: status.value,
    assignee: trimmedAssignee,
    dueDate: dueDate.value,
  })
}
</script>

<template>
  <div
    v-if="isOpen"
    class="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
    role="dialog"
    aria-modal="true"
    :aria-label="initialTask ? 'Edit Task' : 'Create Task'"
    @click.self="emit('close')"
  >
    <div class="w-full max-w-lg rounded-xl border border-slate-200 bg-white shadow-xl">
      <div class="flex items-center justify-between border-b border-slate-200 px-6 py-4">
        <h2 class="text-lg font-semibold text-slate-900">
          {{ initialTask ? 'Edit Task' : 'Create New Task' }}
        </h2>
        <button
          type="button"
          aria-label="Close modal"
          class="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
          @click="emit('close')"
        >
          <X class="h-5 w-5" />
        </button>
      </div>

      <form class="space-y-4 p-6" @submit.prevent="handleSubmit">
        <p v-if="error" class="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700">
          {{ error }}
        </p>

        <div>
          <label for="vue-task-title" class="block text-sm font-medium text-slate-700">
            Title <span class="text-rose-500">*</span>
          </label>
          <input
            id="vue-task-title"
            v-model="title"
            type="text"
            placeholder="e.g., Prepare Q1 Report"
            class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
        </div>

        <div>
          <label for="vue-task-desc" class="block text-sm font-medium text-slate-700">
            Description
          </label>
          <textarea
            id="vue-task-desc"
            v-model="description"
            rows="3"
            placeholder="Brief details about the task..."
            class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
        </div>

        <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label for="vue-task-assignee" class="block text-sm font-medium text-slate-700">
              Assignee <span class="text-rose-500">*</span>
            </label>
            <input
              id="vue-task-assignee"
              v-model="assignee"
              type="text"
              placeholder="e.g., Aarav Sharma"
              class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>

          <div>
            <label for="vue-task-due" class="block text-sm font-medium text-slate-700">
              Due Date <span class="text-rose-500">*</span>
            </label>
            <input
              id="vue-task-due"
              v-model="dueDate"
              type="date"
              class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>
        </div>

        <div>
          <label for="vue-task-status" class="block text-sm font-medium text-slate-700">
            Status
          </label>
          <select
            id="vue-task-status"
            v-model="status"
            class="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          >
            <option v-for="option in TASK_STATUSES" :key="option" :value="option">
              {{ option }}
            </option>
          </select>
        </div>

        <div class="flex items-center justify-end gap-2 border-t border-slate-200 pt-4">
          <button
            type="button"
            class="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            @click="emit('close')"
          >
            Cancel
          </button>
          <button
            type="submit"
            class="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
          >
            {{ initialTask ? 'Save Changes' : 'Create Task' }}
          </button>
        </div>
      </form>
    </div>
  </div>
</template>
