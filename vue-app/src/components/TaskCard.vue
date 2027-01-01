<script setup>
import { Calendar, User, Pencil, Trash2, History } from 'lucide-vue-next'
import { TASK_STATUSES, STATUS_STYLES } from '../data/mockTasks'

defineProps({
  task: {
    type: Object,
    required: true,
  },
  isSelected: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['status-change', 'edit', 'delete', 'select-history'])

function formatDate(dateString) {
  if (!dateString) return 'No due date'
  const date = new Date(`${dateString}T00:00:00`)
  if (Number.isNaN(date.getTime())) return dateString
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}
</script>

<template>
  <article
    class="flex flex-col justify-between rounded-xl border bg-white p-5 shadow-xs transition-shadow hover:shadow-sm"
    :class="isSelected ? 'border-indigo-400 ring-2 ring-indigo-500/20' : 'border-slate-200'"
  >
    <div>
      <div class="flex items-start justify-between gap-3">
        <h3 class="text-base font-semibold leading-snug text-slate-900">
          {{ task.title }}
        </h3>
        <span
          class="shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-medium"
          :class="STATUS_STYLES[task.status] || 'bg-slate-100 text-slate-700 border-slate-200'"
        >
          {{ task.status }}
        </span>
      </div>

      <p class="mt-2 text-sm leading-relaxed text-slate-600">
        {{ task.description || 'No description provided.' }}
      </p>
    </div>

    <div class="mt-4 border-t border-slate-100 pt-4">
      <div class="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-500">
        <span class="inline-flex items-center gap-1.5">
          <User class="h-3.5 w-3.5 text-slate-400" />
          <span class="font-medium text-slate-700">{{ task.assignee }}</span>
        </span>
        <span class="inline-flex items-center gap-1.5">
          <Calendar class="h-3.5 w-3.5 text-slate-400" />
          <span>Due {{ formatDate(task.dueDate) }}</span>
        </span>
      </div>

      <div class="mt-3 flex flex-wrap items-center justify-between gap-2">
        <select
          :aria-label="`Change status for ${task.title}`"
          :value="task.status"
          class="rounded-lg border border-slate-300 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          @change="emit('status-change', task.id, $event.target.value)"
        >
          <option v-for="status in TASK_STATUSES" :key="status" :value="status">
            {{ status }}
          </option>
        </select>

        <div class="flex items-center gap-1">
          <button
            type="button"
            class="inline-flex items-center gap-1 rounded-lg px-2 py-1.5 text-xs font-medium transition-colors"
            :class="
              isSelected
                ? 'bg-indigo-50 text-indigo-700'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            "
            @click.stop="emit('select-history', task.id)"
          >
            <History class="h-3.5 w-3.5" />
            <span>History</span>
          </button>
          <button
            type="button"
            class="inline-flex items-center gap-1 rounded-lg px-2 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
            @click.stop="emit('edit', task)"
          >
            <Pencil class="h-3.5 w-3.5" />
            <span>Edit</span>
          </button>
          <button
            type="button"
            class="inline-flex items-center gap-1 rounded-lg px-2 py-1.5 text-xs font-medium text-rose-600 transition-colors hover:bg-rose-50 hover:text-rose-700"
            @click.stop="emit('delete', task.id)"
          >
            <Trash2 class="h-3.5 w-3.5" />
            <span>Delete</span>
          </button>
        </div>
      </div>
    </div>
  </article>
</template>
