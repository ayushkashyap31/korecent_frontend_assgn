export const TASK_STATUSES = ['Open', 'In Progress', 'Completed']

export const STATUS_FILTER_OPTIONS = ['All', ...TASK_STATUSES]

export const STATUS_STYLES = {
  Open: 'bg-sky-50 text-sky-700 border-sky-200',
  'In Progress': 'bg-amber-50 text-amber-700 border-amber-200',
  Completed: 'bg-emerald-50 text-emerald-700 border-emerald-200',
}

export const MOCK_TASKS = [
  {
    id: 'task-1',
    title: 'Prepare Q1 Performance Review',
    description: 'Collect sprint metrics and summarize team deliverables for Q1 review.',
    status: 'Open',
    assignee: 'Aarav Sharma',
    dueDate: '2027-01-12',
    createdAt: '2026-12-30T09:00:00.000Z',
  },
  {
    id: 'task-2',
    title: 'Update Onboarding Checklist',
    description: 'Add new security training links and local dev setup instructions.',
    status: 'In Progress',
    assignee: 'Priya Nair',
    dueDate: '2027-01-08',
    createdAt: '2026-12-29T14:30:00.000Z',
  },
  {
    id: 'task-3',
    title: 'Audit Access Permissions',
    description: 'Verify role-based access levels for engineering and QA environments.',
    status: 'Completed',
    assignee: 'Rohan Verma',
    dueDate: '2027-01-03',
    createdAt: '2026-12-28T11:15:00.000Z',
  },
  {
    id: 'task-4',
    title: 'Finalize Client Demo Deck',
    description: 'Incorporate product feedback and verify live walkthrough scenarios.',
    status: 'Open',
    assignee: 'Sneha Patel',
    dueDate: '2027-01-18',
    createdAt: '2026-12-30T16:45:00.000Z',
  },
  {
    id: 'task-5',
    title: 'Optimize Dashboard Queries',
    description: 'Reduce redundant payload fields on the weekly reporting endpoint.',
    status: 'In Progress',
    assignee: 'Vikram Joshi',
    dueDate: '2027-01-10',
    createdAt: '2026-12-27T10:20:00.000Z',
  },
]
