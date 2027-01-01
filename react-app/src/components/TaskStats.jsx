import { ListTodo, CircleDot, Clock, CheckCircle2 } from 'lucide-react'

export default function TaskStats({ counts }) {
  const cards = [
    {
      label: 'Total Tasks',
      value: counts.total,
      icon: ListTodo,
      iconBg: 'bg-slate-100 text-slate-700',
      valueColor: 'text-slate-900',
    },
    {
      label: 'Open',
      value: counts.open,
      icon: CircleDot,
      iconBg: 'bg-sky-50 text-sky-600',
      valueColor: 'text-sky-700',
    },
    {
      label: 'In Progress',
      value: counts.inProgress,
      icon: Clock,
      iconBg: 'bg-amber-50 text-amber-600',
      valueColor: 'text-amber-700',
    },
    {
      label: 'Completed',
      value: counts.completed,
      icon: CheckCircle2,
      iconBg: 'bg-emerald-50 text-emerald-600',
      valueColor: 'text-emerald-700',
    },
  ]

  return (
    <section aria-label="Task summary" className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon
        return (
          <div
            key={card.label}
            className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-xs"
          >
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                {card.label}
              </p>
              <p className={`mt-1 text-2xl font-semibold ${card.valueColor}`}>
                {card.value}
              </p>
            </div>
            <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${card.iconBg}`}>
              <Icon className="h-5 w-5" />
            </div>
          </div>
        )
      })}
    </section>
  )
}
