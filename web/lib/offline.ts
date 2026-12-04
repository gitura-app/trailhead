import type { Trip } from '../../src/store/types'

const KEY = 'trailhead:trips'

export function saveOffline(trips: Trip[]): void {
  localStorage.setItem(KEY, JSON.stringify({ at: Date.now(), trips }))
}

export function loadOffline(): Trip[] {
  const raw = localStorage.getItem(KEY)
  return raw ? JSON.parse(raw).trips : []
}
