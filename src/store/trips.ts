import { readFile } from 'node:fs/promises'
import type { Trip } from './types'

export type { Stage, Trip } from './types'

export interface TripStore {
  list(): Promise<Trip[]>
  get(id: string): Promise<Trip | undefined>
}

export function fileStore(path = 'data/trips.json'): TripStore {
  let cache: Trip[] | undefined
  const load = async () => (cache ??= JSON.parse(await readFile(path, 'utf8')) as Trip[])

  return {
    list: load,
    get: async (id) => (await load()).find((t) => t.id === id),
  }
}

const store = fileStore()

export const listTrips = () => store.list()
export const getTrip = (id: string) => store.get(id)
