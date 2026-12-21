import { createServer } from 'node:http'
import { tripsRoute } from './routes/trips'
import { rateLimit } from './middleware/rateLimit'

const limit = rateLimit(60, 60_000)

const port = Number(process.env.PORT ?? 3000)

const server = createServer(async (req, res) => {
  if (req.url?.startsWith('/api/trips')) {
    if (!limit(req, res)) return
    return tripsRoute(req, res)
  }
  res.writeHead(404).end()
})

server.listen(port, () => {
  console.log(`trailhead listening on :${port}`)
})
