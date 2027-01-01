import { useState, useEffect } from 'react'
import { Briefcase } from 'lucide-react'
import { MOCK_TASKS } from './data/mockTasks'
import {
  loadTasks,
  saveTasks,
  loadActivities,
  saveActivities,
} from './utils/storage'
import TaskStats from './components/TaskStats'
import TaskFilters from './components/TaskFilters'
import TaskList from './components/TaskList'
import TaskFormModal from './components/TaskFormModal'
import ActivityHistory from './components/ActivityHistory'
import ConfirmDeleteModal from './components/ConfirmDeleteModal'

const TASKS_STORAGE_KEY = 'etm_react_tasks_v1'
const ACTIVITIES_STORAGE_KEY = 'etm_react_activities_v1'

export default function App() {
  const [tasks, setTasks] = useState(() => loadTasks(TASKS_STORAGE_KEY, MOCK_TASKS))
  const [activities, setActivities] = useState(() =>
    loadActivities(ACTIVITIES_STORAGE_KEY)
  )
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [selectedTaskId, setSelectedTaskId] = useState('')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingTask, setEditingTask] = useState(null)
  const [taskToDelete, setTaskToDelete] = useState(null)

  useEffect(() => {
    saveTasks(TASKS_STORAGE_KEY, tasks)
  }, [tasks])

  useEffect(() => {
    saveActivities(ACTIVITIES_STORAGE_KEY, activities)
  }, [activities])

  const taskCounts = { total: tasks.length, open: 0, inProgress: 0, completed: 0 }
  for (const task of tasks) {
    if (task.status === 'Open') taskCounts.open += 1
    else if (task.status === 'In Progress') taskCounts.inProgress += 1
    else if (task.status === 'Completed') taskCounts.completed += 1
  }

  const query = searchQuery.trim().toLowerCase()
  const filteredTasks = tasks.filter((task) => {
    const matchesTitle = !query || task.title.toLowerCase().includes(query)
    const matchesStatus = statusFilter === 'All' || task.status === statusFilter
    return matchesTitle && matchesStatus
  })

  const hasActiveFilters = query !== '' || statusFilter !== 'All'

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
    setActivities((prev) => [entry, ...prev])
  }

  function createTask(taskData) {
    const newTask = {
      id: `task-${Date.now()}`,
      ...taskData,
      createdAt: new Date().toISOString(),
    }
    setTasks((prev) => [newTask, ...prev])
    recordActivity({
      taskId: newTask.id,
      taskTitle: newTask.title,
      type: 'CREATED',
      previousStatus: null,
      newStatus: newTask.status,
    })
  }

  function updateTask(id, taskData) {
    const existingTask = tasks.find((task) => task.id === id)
    if (!existingTask) return

    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, ...taskData } : task))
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
    const existingTask = tasks.find((task) => task.id === id)
    if (!existingTask || existingTask.status === newStatus) return

    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, status: newStatus } : task))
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
    const target = tasks.find((task) => task.id === id) || null
    setTaskToDelete(target)
  }

  function cancelDeleteTask() {
    setTaskToDelete(null)
  }

  function confirmDeleteTask() {
    if (!taskToDelete) return
    const id = taskToDelete.id
    setTasks((prev) => prev.filter((task) => task.id !== id))
    if (selectedTaskId === id) {
      setSelectedTaskId('')
    }
    setTaskToDelete(null)
  }

  function selectTaskHistory(id) {
    setSelectedTaskId((prev) => (prev === id ? '' : id))
  }

  function openCreateModal() {
    setEditingTask(null)
    setIsModalOpen(true)
  }

  function openEditModal(task) {
    setEditingTask(task)
    setIsModalOpen(true)
  }

  function closeModal() {
    setIsModalOpen(false)
    setEditingTask(null)
  }

  function handleFormSubmit(formData) {
    if (editingTask) {
      updateTask(editingTask.id, formData)
    } else {
      createTask(formData)
    }
    closeModal()
  }

  function clearFilters() {
    setSearchQuery('')
    setStatusFilter('All')
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-600 text-white">
              <Briefcase className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-lg font-semibold text-slate-900">Employee Task Manager</h1>
              <p className="text-xs text-slate-500">React Functional Components</p>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6">
        <TaskStats counts={taskCounts} />

        <TaskFilters
          searchQuery={searchQuery}
          statusFilter={statusFilter}
          onSearchChange={setSearchQuery}
          onStatusFilterChange={setStatusFilter}
          onAddTask={openCreateModal}
        />

        <TaskList
          tasks={filteredTasks}
          selectedTaskId={selectedTaskId}
          hasActiveFilters={hasActiveFilters}
          onStatusChange={updateTaskStatus}
          onEdit={openEditModal}
          onDelete={requestDeleteTask}
          onSelectHistory={selectTaskHistory}
          onClearFilters={clearFilters}
        />

        <ActivityHistory
          activities={activities}
          tasks={tasks}
          selectedTaskId={selectedTaskId}
          onSelectTask={setSelectedTaskId}
        />
      </main>

      {isModalOpen && (
        <TaskFormModal
          key={editingTask ? editingTask.id : 'new'}
          initialTask={editingTask}
          onClose={closeModal}
          onSubmit={handleFormSubmit}
        />
      )}

      {taskToDelete && (
        <ConfirmDeleteModal
          task={taskToDelete}
          onCancel={cancelDeleteTask}
          onConfirm={confirmDeleteTask}
        />
      )}
    </div>
  )
}
