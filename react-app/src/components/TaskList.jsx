import { ClipboardList } from 'lucide-react'
import TaskCard from './TaskCard'

export default function TaskList({
  tasks,
  selectedTaskId,
  hasActiveFilters,
  onStatusChange,
  onEdit,
  onDelete,
  onSelectHistory,
  onClearFilters,
}) {
  if (tasks.length === 0) {
    return (
      <section className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-400">
          <ClipboardList className="h-6 w-6" />
        </div>
        <h3 className="mt-3 text-sm font-semibold text-slate-900">No tasks found</h3>
        <p className="mt-1 text-sm text-slate-500">
          {hasActiveFilters
            ? 'Try adjusting your search query or status filter.'
            : 'Create your first employee task to get started.'}
        </p>
        {hasActiveFilters && (
          <button
            type="button"
            className="mt-4 rounded-lg border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
            onClick={onClearFilters}
          >
            Clear filters
          </button>
        )}
      </section>
    )
  }

  return (
    <section className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          isSelected={task.id === selectedTaskId}
          onStatusChange={onStatusChange}
          onEdit={onEdit}
          onDelete={onDelete}
          onSelectHistory={onSelectHistory}
        />
      ))}
    </section>
  )
}
