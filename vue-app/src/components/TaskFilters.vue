<script setup>
import { Search, Plus, X } from 'lucide-vue-next'
import { STATUS_FILTER_OPTIONS } from '../data/mockTasks'

defineProps({
  searchQuery: {
    type: String,
    required: true,
  },
  statusFilter: {
    type: String,
    required: true,
  },
})

const emit = defineEmits(['update:searchQuery', 'update:statusFilter', 'add-task'])
</script>

<template>
  <section class="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-xs md:flex-row md:items-center md:justify-between">
    <div class="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center">
      <div class="relative flex-1 sm:max-w-xs">
        <Search class="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          :value="searchQuery"
          placeholder="Search tasks by title..."
          class="w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-8 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          @input="emit('update:searchQuery', $event.target.value)"
        />
        <button
          v-if="searchQuery"
          type="button"
          aria-label="Clear search"
          class="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
          @click="emit('update:searchQuery', '')"
        >
          <X class="h-4 w-4" />
        </button>
      </div>

      <div class="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by status">
        <button
          v-for="option in STATUS_FILTER_OPTIONS"
          :key="option"
          type="button"
          class="rounded-lg px-3 py-1.5 text-xs font-medium transition-colors"
          :class="
            statusFilter === option
              ? 'bg-indigo-600 text-white shadow-xs'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          "
          @click="emit('update:statusFilter', option)"
        >
          {{ option }}
        </button>
      </div>
    </div>

    <button
      type="button"
      class="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-xs transition-colors hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
      @click="emit('add-task')"
    >
      <Plus class="h-4 w-4" />
      <span>New Task</span>
    </button>
  </section>
</template>
