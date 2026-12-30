// Named scripts in localStorage: [{ name, savedAt, config }], newest first.

const STORAGE_KEY = 'stationeers-sorter-scripts'

export function listScripts() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    if (Array.isArray(saved)) return saved.filter((s) => s?.name && Array.isArray(s.config?.instructions))
  } catch { /* ignore broken storage */ }
  return []
}

// Both writers throw if the storage is full or unavailable.
export function saveScript(name, config) {
  const others = listScripts().filter((s) => s.name !== name)
  localStorage.setItem(STORAGE_KEY, JSON.stringify([{ name, savedAt: Date.now(), config }, ...others]))
}

export function deleteScript(name) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(listScripts().filter((s) => s.name !== name)))
}
