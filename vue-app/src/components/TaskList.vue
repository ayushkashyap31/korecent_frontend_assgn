<script setup>
import { ClipboardList } from 'lucide-vue-next'
import TaskCard from './TaskCard.vue'

defineProps({
  tasks: {
    type: Array,
    required: true,
  },
  selectedTaskId: {
    type: String,
    default: '',
  },
  hasActiveFilters: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['status-change', 'edit', 'delete', 'select-history', 'clear-filters'])
</script>

<template>
  <section v-if="tasks.length > 0" class="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
    <TaskCard
      v-for="task in tasks"
      :key="task.id"
      :task="task"
      :is-selected="task.id === selectedTaskId"
      @status-change="(id, status) => emit('status-change', id, status)"
      @edit="(item) => emit('edit', item)"
      @delete="(id) => emit('delete', id)"
      @select-history="(id) => emit('select-history', id)"
    />
  </section>

  <section
    v-else
    class="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center"
  >
    <div class="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-400">
      <ClipboardList class="h-6 w-6" />
    </div>
    <h3 class="mt-3 text-sm font-semibold text-slate-900">No tasks found</h3>
    <p class="mt-1 text-sm text-slate-500">
      {{
        hasActiveFilters
          ? 'Try adjusting your search query or status filter.'
          : 'Create your first employee task to get started.'
      }}
    </p>
    <button
      v-if="hasActiveFilters"
      type="button"
      class="mt-4 rounded-lg border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
      @click="emit('clear-filters')"
    >
      Clear filters
    </button>
  </section>
</template>
