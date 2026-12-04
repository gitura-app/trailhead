import type { IncomingMessage, ServerResponse } from 'node:http'

interface Bucket {
  tokens: number
  updated: number
}

const buckets = new Map<string, Bucket>()

export function rateLimit(limit: number, perMs: number) {
  return (req: IncomingMessage, res: ServerResponse): boolean => {
    const key = req.socket.remoteAddress ?? 'unknown'
    const now = Date.now()
    const b = buckets.get(key) ?? { tokens: limit, updated: now }

    b.tokens = Math.min(limit, b.tokens + ((now - b.updated) / perMs) * limit)
    b.updated = now

    if (b.tokens < 1) {
      res.writeHead(429, { 'retry-after': String(Math.ceil(perMs / 1000)) }).end()
      buckets.set(key, b)
      return false
    }

    b.tokens -= 1
    buckets.set(key, b)
    return true
  }
}
