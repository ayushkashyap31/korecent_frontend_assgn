<script setup>
import { computed } from 'vue'
import { ListTodo, CircleDot, Clock, CheckCircle2 } from 'lucide-vue-next'

const props = defineProps({
  counts: {
    type: Object,
    required: true,
  },
})

const cards = computed(() => [
  {
    label: 'Total Tasks',
    value: props.counts.total,
    icon: ListTodo,
    iconBg: 'bg-slate-100 text-slate-700',
    valueColor: 'text-slate-900',
  },
  {
    label: 'Open',
    value: props.counts.open,
    icon: CircleDot,
    iconBg: 'bg-sky-50 text-sky-600',
    valueColor: 'text-sky-700',
  },
  {
    label: 'In Progress',
    value: props.counts.inProgress,
    icon: Clock,
    iconBg: 'bg-amber-50 text-amber-600',
    valueColor: 'text-amber-700',
  },
  {
    label: 'Completed',
    value: props.counts.completed,
    icon: CheckCircle2,
    iconBg: 'bg-emerald-50 text-emerald-600',
    valueColor: 'text-emerald-700',
  },
])
</script>

<template>
  <section aria-label="Task summary" class="grid grid-cols-2 gap-4 lg:grid-cols-4">
    <div
      v-for="card in cards"
      :key="card.label"
      class="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-xs"
    >
      <div>
        <p class="text-xs font-medium uppercase tracking-wide text-slate-500">
          {{ card.label }}
        </p>
        <p class="mt-1 text-2xl font-semibold" :class="card.valueColor">
          {{ card.value }}
        </p>
      </div>
      <div class="flex h-10 w-10 items-center justify-center rounded-lg" :class="card.iconBg">
        <component :is="card.icon" class="h-5 w-5" />
      </div>
    </div>
  </section>
</template>
