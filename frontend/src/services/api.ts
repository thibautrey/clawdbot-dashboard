// API Client
const API_BASE = 'http://localhost:5174/api'

export async function fetchStats() {
  const res = await fetch(`${API_BASE}/stats`)
  return res.json()
}

export async function fetchMemory() {
  const res = await fetch(`${API_BASE}/memory`)
  return res.json()
}

export async function fetchDailyMemory() {
  const res = await fetch(`${API_BASE}/daily-memory`)
  return res.json()
}

export async function fetchTips() {
  const res = await fetch(`${API_BASE}/tips`)
  return res.json()
}

export async function fetchTasks() {
  const res = await fetch(`${API_BASE}/tasks`)
  return res.json()
}

export async function fetchGoals() {
  const res = await fetch(`${API_BASE}/goals`)
  return res.json()
}

export async function fetchSkills() {
  const res = await fetch(`${API_BASE}/skills`)
  return res.json()
}

export async function fetchCacheStatus() {
  const res = await fetch(`${API_BASE}/cache-status`)
  return res.json()
}
