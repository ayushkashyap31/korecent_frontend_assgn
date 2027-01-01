<script setup>
import { ref, computed, watch } from 'vue'
import { Briefcase } from 'lucide-vue-next'
import { MOCK_TASKS } from './data/mockTasks'
import { loadTasks, saveTasks, loadActivities, saveActivities } from './utils/storage'
import TaskStats from './components/TaskStats.vue'
import TaskFilters from './components/TaskFilters.vue'
import TaskList from './components/TaskList.vue'
import TaskFormModal from './components/TaskFormModal.vue'
import ActivityHistory from './components/ActivityHistory.vue'
import ConfirmDeleteModal from './components/ConfirmDeleteModal.vue'

const TASKS_STORAGE_KEY = 'etm_vue_tasks_v1'
const ACTIVITIES_STORAGE_KEY = 'etm_vue_activities_v1'

const tasks = ref(loadTasks(TASKS_STORAGE_KEY, MOCK_TASKS))
const activities = ref(loadActivities(ACTIVITIES_STORAGE_KEY))
const searchQuery = ref('')
const statusFilter = ref('All')
const selectedTaskId = ref('')
const isModalOpen = ref(false)
const editingTask = ref(null)
const taskToDelete = ref(null)

watch(
  tasks,
  (updatedTasks) => {
    saveTasks(TASKS_STORAGE_KEY, updatedTasks)
  },
  { deep: true }
)

watch(
  activities,
  (updatedActivities) => {
    saveActivities(ACTIVITIES_STORAGE_KEY, updatedActivities)
  },
  { deep: true }
)

const taskCounts = computed(() => {
  const counts = { total: tasks.value.length, open: 0, inProgress: 0, completed: 0 }
  for (const task of tasks.value) {
    if (task.status === 'Open') counts.open += 1
    else if (task.status === 'In Progress') counts.inProgress += 1
    else if (task.status === 'Completed') counts.completed += 1
  }
  return counts
})

const filteredTasks = computed(() => {
  const query = searchQuery.value.trim().toLowerCase()
  return tasks.value.filter((task) => {
    const matchesTitle = !query || task.title.toLowerCase().includes(query)
    const matchesStatus = statusFilter.value === 'All' || task.status === statusFilter.value
    return matchesTitle && matchesStatus
  })
})

const hasActiveFilters = computed(
  () => searchQuery.value.trim() !== '' || statusFilter.value !== 'All'
)

function recordActivity({ taskId, taskTitle, type, previousStatus, newStatus }) {
  const entry = {
    id: `act-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    taskId,
    taskTitle,
    type,
    previousStatus,
    newStatus,
    actor: 'Demo User',
    timestamp: new Date().toISOString(),
  }
  activities.value = [entry, ...activities.value]
}

function createTask(taskData) {
  const newTask = {
    id: `task-${Date.now()}`,
    ...taskData,
    createdAt: new Date().toISOString(),
  }
  tasks.value = [newTask, ...tasks.value]
  recordActivity({
    taskId: newTask.id,
    taskTitle: newTask.title,
    type: 'CREATED',
    previousStatus: null,
    newStatus: newTask.status,
  })
}

function updateTask(id, taskData) {
  const existingTask = tasks.value.find((task) => task.id === id)
  if (!existingTask) return

  tasks.value = tasks.value.map((task) =>
    task.id === id ? { ...task, ...taskData } : task
  )

  if (existingTask.status !== taskData.status) {
    recordActivity({
      taskId: id,
      taskTitle: taskData.title,
      type: 'STATUS_CHANGED',
      previousStatus: existingTask.status,
      newStatus: taskData.status,
    })
  }
}

function updateTaskStatus(id, newStatus) {
  const existingTask = tasks.value.find((task) => task.id === id)
  if (!existingTask || existingTask.status === newStatus) return

  tasks.value = tasks.value.map((task) =>
    task.id === id ? { ...task, status: newStatus } : task
  )

  recordActivity({
    taskId: id,
    taskTitle: existingTask.title,
    type: 'STATUS_CHANGED',
    previousStatus: existingTask.status,
    newStatus,
  })
}

function requestDeleteTask(id) {
  taskToDelete.value = tasks.value.find((task) => task.id === id) || null
}

function cancelDeleteTask() {
  taskToDelete.value = null
}

function confirmDeleteTask() {
  if (!taskToDelete.value) return
  const id = taskToDelete.value.id
  tasks.value = tasks.value.filter((task) => task.id !== id)
  if (selectedTaskId.value === id) {
    selectedTaskId.value = ''
  }
  taskToDelete.value = null
}

function selectTaskHistory(id) {
  selectedTaskId.value = selectedTaskId.value === id ? '' : id
}

function openCreateModal() {
  editingTask.value = null
  isModalOpen.value = true
}

function openEditModal(task) {
  editingTask.value = task
  isModalOpen.value = true
}

function closeModal() {
  isModalOpen.value = false
  editingTask.value = null
}

function handleFormSubmit(formData) {
  if (editingTask.value) {
    updateTask(editingTask.value.id, formData)
  } else {
    createTask(formData)
  }
  closeModal()
}

function clearFilters() {
  searchQuery.value = ''
  statusFilter.value = 'All'
}
</script>

<template>
  <div class="min-h-screen bg-slate-50">
    <header class="border-b border-slate-200 bg-white">
      <div class="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <div class="flex items-center gap-3">
          <div class="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-600 text-white">
            <Briefcase class="h-5 w-5" />
          </div>
          <div>
            <h1 class="text-lg font-semibold text-slate-900">Employee Task Manager</h1>
            <p class="text-xs text-slate-500">Vue 3 Composition API</p>
          </div>
        </div>
      </div>
    </header>

    <main class="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6">
      <TaskStats :counts="taskCounts" />

      <TaskFilters
        v-model:search-query="searchQuery"
        v-model:status-filter="statusFilter"
        @add-task="openCreateModal"
      />

      <TaskList
        :tasks="filteredTasks"
        :selected-task-id="selectedTaskId"
        :has-active-filters="hasActiveFilters"
        @status-change="updateTaskStatus"
        @edit="openEditModal"
        @delete="requestDeleteTask"
        @select-history="selectTaskHistory"
        @clear-filters="clearFilters"
      />

      <ActivityHistory
        :activities="activities"
        :tasks="tasks"
        v-model:selected-task-id="selectedTaskId"
      />
    </main>

    <TaskFormModal
      :is-open="isModalOpen"
      :initial-task="editingTask"
      @close="closeModal"
      @submit="handleFormSubmit"
    />

    <ConfirmDeleteModal
      :task="taskToDelete"
      @cancel="cancelDeleteTask"
      @confirm="confirmDeleteTask"
    />
  </div>
</template>
