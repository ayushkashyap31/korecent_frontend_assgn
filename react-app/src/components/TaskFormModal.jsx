import { useState } from 'react'
import { X } from 'lucide-react'
import { TASK_STATUSES } from '../data/mockTasks'

export default function TaskFormModal({ initialTask, onClose, onSubmit }) {
  const [title, setTitle] = useState(initialTask?.title ?? '')
  const [description, setDescription] = useState(initialTask?.description ?? '')
  const [status, setStatus] = useState(initialTask?.status ?? 'Open')
  const [assignee, setAssignee] = useState(initialTask?.assignee ?? '')
  const [dueDate, setDueDate] = useState(initialTask?.dueDate ?? '')
  const [error, setError] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    const trimmedTitle = title.trim()
    const trimmedAssignee = assignee.trim()

    if (!trimmedTitle || !trimmedAssignee || !dueDate) {
      setError('Please fill in title, assignee, and due date.')
      return
    }

    onSubmit({
      title: trimmedTitle,
      description: description.trim(),
      status,
      assignee: trimmedAssignee,
      dueDate,
    })
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-label={initialTask ? 'Edit Task' : 'Create Task'}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="w-full max-w-lg rounded-xl border border-slate-200 bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <h2 className="text-lg font-semibold text-slate-900">
            {initialTask ? 'Edit Task' : 'Create New Task'}
          </h2>
          <button
            type="button"
            aria-label="Close modal"
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
            onClick={onClose}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form className="space-y-4 p-6" onSubmit={handleSubmit}>
          {error && (
            <p className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700">
              {error}
            </p>
          )}

          <div>
            <label htmlFor="react-task-title" className="block text-sm font-medium text-slate-700">
              Title <span className="text-rose-500">*</span>
            </label>
            <input
              id="react-task-title"
              type="text"
              value={title}
              placeholder="e.g., Prepare Q1 Report"
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div>
            <label htmlFor="react-task-desc" className="block text-sm font-medium text-slate-700">
              Description
            </label>
            <textarea
              id="react-task-desc"
              rows={3}
              value={description}
              placeholder="Brief details about the task..."
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="react-task-assignee" className="block text-sm font-medium text-slate-700">
                Assignee <span className="text-rose-500">*</span>
              </label>
              <input
                id="react-task-assignee"
                type="text"
                value={assignee}
                placeholder="e.g., Aarav Sharma"
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                onChange={(e) => setAssignee(e.target.value)}
              />
            </div>

            <div>
              <label htmlFor="react-task-due" className="block text-sm font-medium text-slate-700">
                Due Date <span className="text-rose-500">*</span>
              </label>
              <input
                id="react-task-due"
                type="date"
                value={dueDate}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                onChange={(e) => setDueDate(e.target.value)}
              />
            </div>
          </div>

          <div>
            <label htmlFor="react-task-status" className="block text-sm font-medium text-slate-700">
              Status
            </label>
            <select
              id="react-task-status"
              value={status}
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              onChange={(e) => setStatus(e.target.value)}
            >
              {TASK_STATUSES.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center justify-end gap-2 border-t border-slate-200 pt-4">
            <button
              type="button"
              className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
              onClick={onClose}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
            >
              {initialTask ? 'Save Changes' : 'Create Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
