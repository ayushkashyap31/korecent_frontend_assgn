function loadArray(storageKey, defaultData) {
  try {
    const raw = localStorage.getItem(storageKey)
    if (!raw) return defaultData
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : defaultData
  } catch {
    return defaultData
  }
}

function saveArray(storageKey, items) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(items))
  } catch {
    // Ignore storage quota or private-mode errors
  }
}

export function loadTasks(storageKey, defaultData) {
  return loadArray(storageKey, defaultData)
}

export function saveTasks(storageKey, tasks) {
  saveArray(storageKey, tasks)
}

export function loadActivities(storageKey) {
  return loadArray(storageKey, [])
}

export function saveActivities(storageKey, activities) {
  saveArray(storageKey, activities)
}
