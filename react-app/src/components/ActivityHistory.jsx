import { History, PlusCircle, ArrowRightLeft, ArrowRight, User } from 'lucide-react'
import { STATUS_STYLES } from '../data/mockTasks'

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

export default function ActivityHistory({
  activities,
  tasks,
  selectedTaskId,
  onSelectTask,
}) {
  const visibleActivities = selectedTaskId
    ? activities.filter((item) => item.taskId === selectedTaskId)
    : activities

  return (
    <section aria-label="Activity history" className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
      <div className="flex flex-col gap-3 border-b border-slate-200 pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
            <History className="h-4 w-4" />
          </div>
          <div>
            <h2 className="text-base font-semibold text-slate-900">Activity History</h2>
            <p className="text-xs text-slate-500">
              Tracks task creation and status changes
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <select
            aria-label="Filter activity history by task"
            value={selectedTaskId}
            className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            onChange={(e) => onSelectTask(e.target.value)}
          >
            <option value="">All Tasks</option>
            {tasks.map((task) => (
              <option key={task.id} value={task.id}>
                {task.title}
              </option>
            ))}
          </select>

          {selectedTaskId && (
            <button
              type="button"
              className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50"
              onClick={() => onSelectTask('')}
            >
              Show All
            </button>
          )}
        </div>
      </div>

      {visibleActivities.length > 0 ? (
        <div className="mt-4 divide-y divide-slate-100">
          {visibleActivities.map((activity) => {
            const isCreated = activity.type === 'CREATED'
            const prevBadge =
              STATUS_STYLES[activity.previousStatus] ||
              'bg-slate-100 text-slate-700 border-slate-200'
            const nextBadge =
              STATUS_STYLES[activity.newStatus] ||
              'bg-slate-100 text-slate-700 border-slate-200'

            return (
              <div
                key={activity.id}
                className="flex flex-col gap-2 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-start gap-3">
                  <div
                    className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
                      isCreated
                        ? 'bg-emerald-50 text-emerald-600'
                        : 'bg-indigo-50 text-indigo-600'
                    }`}
                  >
                    {isCreated ? (
                      <PlusCircle className="h-4 w-4" />
                    ) : (
                      <ArrowRightLeft className="h-4 w-4" />
                    )}
                  </div>

                  <div>
                    <p className="text-sm text-slate-800">
                      <span className="font-medium">
                        {isCreated ? 'Created task' : 'Updated status'}
                      </span>
                      <span className="text-slate-500"> · </span>
                      <span className="font-semibold text-slate-900">
                        {activity.taskTitle}
                      </span>
                    </p>

                    <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs">
                      {activity.type === 'STATUS_CHANGED' ? (
                        <>
                          <span className={`rounded-full border px-2 py-0.5 font-medium ${prevBadge}`}>
                            {activity.previousStatus}
                          </span>
                          <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
                          <span className={`rounded-full border px-2 py-0.5 font-medium ${nextBadge}`}>
                            {activity.newStatus}
                          </span>
                        </>
                      ) : (
                        <>
                          <span className="text-slate-500">Initial status:</span>
                          <span className={`rounded-full border px-2 py-0.5 font-medium ${nextBadge}`}>
                            {activity.newStatus}
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 pl-10 text-xs text-slate-500 sm:pl-0">
                  <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2 py-0.5 font-medium text-slate-700">
                    <User className="h-3 w-3 text-slate-500" />
                    {activity.actor}
                  </span>
                  <time dateTime={activity.timestamp}>{formatTimestamp(activity.timestamp)}</time>
                </div>
              </div>
            )
          })}
        </div>
      ) : (
        <div className="py-8 text-center">
          <p className="text-sm font-medium text-slate-700">No activity recorded yet</p>
          <p className="mt-1 text-xs text-slate-500">
            {selectedTaskId
              ? 'Create or change the status of this task to see its timeline here.'
              : 'Create a task or change a task status to see activity history.'}
          </p>
        </div>
      )}
    </section>
  )
}
