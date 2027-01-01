import { Calendar, User, Pencil, Trash2, History } from 'lucide-react'
import { TASK_STATUSES, STATUS_STYLES } from '../data/mockTasks'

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

export default function TaskCard({
  task,
  isSelected,
  onStatusChange,
  onEdit,
  onDelete,
  onSelectHistory,
}) {
  const badgeStyle =
    STATUS_STYLES[task.status] || 'bg-slate-100 text-slate-700 border-slate-200'

  return (
    <article
      className={`flex flex-col justify-between rounded-xl border bg-white p-5 shadow-xs transition-shadow hover:shadow-sm ${
        isSelected ? 'border-indigo-400 ring-2 ring-indigo-500/20' : 'border-slate-200'
      }`}
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-base font-semibold leading-snug text-slate-900">
            {task.title}
          </h3>
          <span
            className={`shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-medium ${badgeStyle}`}
          >
            {task.status}
          </span>
        </div>

        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          {task.description || 'No description provided.'}
        </p>
      </div>

      <div className="mt-4 border-t border-slate-100 pt-4">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-500">
          <span className="inline-flex items-center gap-1.5">
            <User className="h-3.5 w-3.5 text-slate-400" />
            <span className="font-medium text-slate-700">{task.assignee}</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5 text-slate-400" />
            <span>Due {formatDate(task.dueDate)}</span>
          </span>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          <select
            aria-label={`Change status for ${task.title}`}
            value={task.status}
            className="rounded-lg border border-slate-300 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            onChange={(e) => onStatusChange(task.id, e.target.value)}
          >
            {TASK_STATUSES.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>

          <div className="flex items-center gap-1">
            <button
              type="button"
              className={`inline-flex items-center gap-1 rounded-lg px-2 py-1.5 text-xs font-medium transition-colors ${
                isSelected
                  ? 'bg-indigo-50 text-indigo-700'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
              onClick={(e) => {
                e.stopPropagation()
                onSelectHistory(task.id)
              }}
            >
              <History className="h-3.5 w-3.5" />
              <span>History</span>
            </button>
            <button
              type="button"
              className="inline-flex items-center gap-1 rounded-lg px-2 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
              onClick={(e) => {
                e.stopPropagation()
                onEdit(task)
              }}
            >
              <Pencil className="h-3.5 w-3.5" />
              <span>Edit</span>
            </button>
            <button
              type="button"
              className="inline-flex items-center gap-1 rounded-lg px-2 py-1.5 text-xs font-medium text-rose-600 transition-colors hover:bg-rose-50 hover:text-rose-700"
              onClick={(e) => {
                e.stopPropagation()
                onDelete(task.id)
              }}
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>Delete</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  )
}
