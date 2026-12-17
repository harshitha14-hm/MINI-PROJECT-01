const STORAGE_KEY = 'skill_swap_prototype_v1'

export function loadAppState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object') return null
    return parsed
  } catch {
    return null
  }
}

export function saveAppState(state) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // Ignore storage quota or private-browsing errors in prototype mode
  }
}

export function clearAppState() {
  try {
    window.localStorage.removeItem(STORAGE_KEY)
  } catch {
    // Ignore errors
  }
}
