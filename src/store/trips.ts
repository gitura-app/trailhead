import { readFile } from 'node:fs/promises'

export interface Stage {
  from: string
  to: string
  km: number
}

export interface Trip {
  id: string
  name: string
  stages: Stage[]
}

let cache: Trip[] | undefined

async function load(): Promise<Trip[]> {
  cache ??= JSON.parse(await readFile('data/trips.json', 'utf8'))
  return cache!
}

export async function listTrips(): Promise<Trip[]> {
  return load()
}

export async function getTrip(id: string): Promise<Trip | undefined> {
  return (await load()).find((t) => t.id === id)
}
