# Employee Task Manager (Vue 3 & React)

A frontend Employee Task Manager built twice inside a single Git repository using **Vue 3** (`vue-app`) and **React** (`react-app`) with JavaScript, Vite, Tailwind CSS, Lucide icons, and `localStorage` persistence.

## Running the Applications

### Vue 3 (`vue-app`)
```bash
cd vue-app
npm install
npm run dev
```

### React (`react-app`)
```bash
cd react-app
npm install
npm run dev
```

---

## Part C — Activity History

### Why Activity History Was Implemented in Both Frameworks
Implementing Activity History in both `vue-app` and `react-app` demonstrates functional parity across both frameworks using each framework's native state-management primitives—without adding external libraries such as Pinia or Redux.

### Vue 3 Composition API Approach (`vue-app`)
- `App.vue` owns `activities` via `ref(loadActivities('etm_vue_activities_v1'))` and `selectedTaskId` via `ref('')`.
- A `watch(activities, ..., { deep: true })` callback is used **only** for `localStorage` persistence.
- Activity entries are recorded directly inside `createTask`, `updateTaskStatus`, and `updateTask` (only when `existingTask.status !== taskData.status`), preventing duplicate or unintended events.

### React Hooks Approach (`react-app`)
- `App.jsx` owns `activities` via `useState(() => loadActivities('etm_react_activities_v1'))` and `selectedTaskId` via `useState('')`.
- A `useEffect` hook is used **only** for `localStorage` persistence whenever `activities` changes.
- Activity entries are recorded directly inside `createTask`, `updateTaskStatus`, and `updateTask` (only when status actually changes), reading `existingTask` before calling state setters so React `StrictMode` does not double-log events.

### Activity Data Structure & LocalStorage Persistence
Each activity record uses the following shape:
```js
{
  id: 'act-1735640000000-abc12',
  taskId: 'task-1',
  taskTitle: 'Prepare Q1 Performance Review',
  type: 'STATUS_CHANGED', // 'CREATED' | 'STATUS_CHANGED'
  previousStatus: 'Open', // null for 'CREATED'
  newStatus: 'In Progress',
  actor: 'Demo User',
  timestamp: '2026-12-31T10:00:00.000Z',
}
```
- Activities are stored independently from tasks under `etm_vue_activities_v1` and `etm_react_activities_v1`.
- Each activity captures a `taskTitle` snapshot at the time of the event so historical records remain intact even if the task's title is later edited.
- Newest activities are prepended and displayed first.

### Fixed `"Demo User"` Assumption
Because there is no authentication or backend in this assignment, all recorded actions use `"Demo User"` as a fixed `actor` string.

### What Was Learned & References
- **Key takeaway**: Logging domain events (like `CREATED` and `STATUS_CHANGED`) inside explicit user-action handlers is simpler, more predictable, and less error-prone than deriving events inside `watch` or `useEffect` callbacks.
- **References consulted**: Existing project files in `vue-app/src/` and `react-app/src/`, along with `oxlint` diagnostics (`set-state-in-effect`) during React verification.
