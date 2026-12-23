import { useSyncExternalStore } from 'react'
import type { Activity } from './logic.ts'
const prefix = 'ashby-exchange:v1:'
const listeners = new Set<() => void>()
const subscribe = (fn: () => void) => {
  listeners.add(fn)
  return () => {
    listeners.delete(fn)
  }
}
let state = 0
function update() {
  state++
  listeners.forEach((fn) => fn())
}
if (typeof window !== 'undefined') window.addEventListener('storage', update)
const backup = new Map<string, string>()
let failed = false
function read<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback
  try {
    const raw = backup.get(key) ?? localStorage.getItem(prefix + key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}
function write(key: string, data: unknown) {
  const raw = JSON.stringify(data)
  try {
    localStorage.setItem(prefix + key, raw)
    backup.delete(key)
  } catch {
    backup.set(key, raw)
    failed = true
  }
  update()
}
export const events = () => read<Activity[]>('events', [])
export function track(event: Activity['event'], id?: string, value?: string) {
  write('events', [...events(), { event, id, value }])
}
export const clearEvents = () => write('events', [])
export const getSaved = () => read<string[]>('saved', [])
export function toggleSave(id: string) {
  const ids = getSaved(),
    saved = ids.includes(id)
  write('saved', saved ? ids.filter((item) => item !== id) : [id, ...ids])
  track(saved ? 'unsave' : 'save', id)
}
export type Draft = {
  id: string
  alias: string
  company: string
  title: string
  problem: string
  built: string
  tools: string
  link: string
  notes: string
  permission: string
}
export const drafts = () => read<Draft[]>('drafts', [])
export function saveDraft(value: Draft) {
  const exists = drafts().some((d) => d.id === value.id)
  write('drafts', [value, ...drafts().filter((d) => d.id !== value.id)])
  if (!exists) track('draft')
}
export function removeDraft(id: string) {
  write(
    'drafts',
    drafts().filter((d) => d.id !== id),
  )
}
export function useStorage() {
  useSyncExternalStore(
    subscribe,
    () => state,
    () => 0,
  )
  return { saved: getSaved(), failed }
}
