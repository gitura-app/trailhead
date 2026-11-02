import type { IncomingMessage, ServerResponse } from 'node:http'
import { listTrips, getTrip } from '../store/trips'

export async function tripsRoute(req: IncomingMessage, res: ServerResponse) {
  const id = req.url?.split('/')[3]
  const body = id ? await getTrip(id) : await listTrips()

  if (!body) {
    res.writeHead(404).end()
    return
  }
  res.writeHead(200, { 'content-type': 'application/json' })
  res.end(JSON.stringify(body))
}
