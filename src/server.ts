import { createServer } from 'node:http'
import { tripsRoute } from './routes/trips'

const port = Number(process.env.PORT ?? 3000)

const server = createServer(async (req, res) => {
  if (req.url?.startsWith('/api/trips')) {
    return tripsRoute(req, res)
  }
  res.writeHead(404).end()
})

server.listen(port, () => {
  console.log(`trailhead listening on :${port}`)
})
