<script setup>
import { computed } from 'vue'
import { History, PlusCircle, ArrowRightLeft, ArrowRight, User } from 'lucide-vue-next'
import { STATUS_STYLES } from '../data/mockTasks'

const props = defineProps({
  activities: {
    type: Array,
    required: true,
  },
  tasks: {
    type: Array,
    required: true,
  },
  selectedTaskId: {
    type: String,
    default: '',
  },
})

const emit = defineEmits(['update:selectedTaskId'])

const visibleActivities = computed(() => {
  if (!props.selectedTaskId) return props.activities
  return props.activities.filter((item) => item.taskId === props.selectedTaskId)
})

function formatTimestamp(isoString) {
  const date = new Date(isoString)
  if (Number.isNaN(date.getTime())) return isoString
  return date.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  })
}
</script>

<template>
  <section aria-label="Activity history" class="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
    <div class="flex flex-col gap-3 border-b border-slate-200 pb-4 sm:flex-row sm:items-center sm:justify-between">
      <div class="flex items-center gap-2.5">
        <div class="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
          <History class="h-4 w-4" />
        </div>
        <div>
          <h2 class="text-base font-semibold text-slate-900">Activity History</h2>
          <p class="text-xs text-slate-500">
            Tracks task creation and status changes
          </p>
        </div>
      </div>

      <div class="flex items-center gap-2">
        <select
          aria-label="Filter activity history by task"
          :value="selectedTaskId"
          class="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          @change="emit('update:selectedTaskId', $event.target.value)"
        >
          <option value="">All Tasks</option>
          <option v-for="task in tasks" :key="task.id" :value="task.id">
            {{ task.title }}
          </option>
        </select>

        <button
          v-if="selectedTaskId"
          type="button"
          class="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50"
          @click="emit('update:selectedTaskId', '')"
        >
          Show All
        </button>
      </div>
    </div>

    <div v-if="visibleActivities.length > 0" class="mt-4 divide-y divide-slate-100">
      <div
        v-for="activity in visibleActivities"
        :key="activity.id"
        class="flex flex-col gap-2 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
      >
        <div class="flex items-start gap-3">
          <div
            class="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full"
            :class="
              activity.type === 'CREATED'
                ? 'bg-emerald-50 text-emerald-600'
                : 'bg-indigo-50 text-indigo-600'
            "
          >
            <PlusCircle v-if="activity.type === 'CREATED'" class="h-4 w-4" />
            <ArrowRightLeft v-else class="h-4 w-4" />
          </div>

          <div>
            <p class="text-sm text-slate-800">
              <span class="font-medium">
                {{ activity.type === 'CREATED' ? 'Created task' : 'Updated status' }}
              </span>
              <span class="text-slate-500"> · </span>
              <span class="font-semibold text-slate-900">{{ activity.taskTitle }}</span>
            </p>

            <div class="mt-1.5 flex flex-wrap items-center gap-2 text-xs">
              <template v-if="activity.type === 'STATUS_CHANGED'">
                <span
                  class="rounded-full border px-2 py-0.5 font-medium"
                  :class="STATUS_STYLES[activity.previousStatus] || 'bg-slate-100 text-slate-700 border-slate-200'"
                >
                  {{ activity.previousStatus }}
                </span>
                <ArrowRight class="h-3.5 w-3.5 text-slate-400" />
                <span
                  class="rounded-full border px-2 py-0.5 font-medium"
                  :class="STATUS_STYLES[activity.newStatus] || 'bg-slate-100 text-slate-700 border-slate-200'"
                >
                  {{ activity.newStatus }}
                </span>
              </template>
              <template v-else>
                <span class="text-slate-500">Initial status:</span>
                <span
                  class="rounded-full border px-2 py-0.5 font-medium"
                  :class="STATUS_STYLES[activity.newStatus] || 'bg-slate-100 text-slate-700 border-slate-200'"
                >
                  {{ activity.newStatus }}
                </span>
              </template>
            </div>
          </div>
        </div>

        <div class="flex items-center gap-3 pl-10 text-xs text-slate-500 sm:pl-0">
          <span class="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2 py-0.5 font-medium text-slate-700">
            <User class="h-3 w-3 text-slate-500" />
            {{ activity.actor }}
          </span>
          <time :datetime="activity.timestamp">{{ formatTimestamp(activity.timestamp) }}</time>
        </div>
      </div>
    </div>

    <div v-else class="py-8 text-center">
      <p class="text-sm font-medium text-slate-700">No activity recorded yet</p>
      <p class="mt-1 text-xs text-slate-500">
        {{
          selectedTaskId
            ? 'Create or change the status of this task to see its timeline here.'
            : 'Create a task or change a task status to see activity history.'
        }}
      </p>
    </div>
  </section>
</template>
