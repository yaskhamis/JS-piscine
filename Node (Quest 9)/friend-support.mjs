import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

const PORT = 5000

const server = createServer(async (req, res) => {
  res.setHeader('Content-Type', 'application/json')

  try {
    const name = decodeURIComponent(req.url.slice(1))
    const content = await readFile(join('guests', `${name}.json`), 'utf8')

    res.statusCode = 200
    res.end(content)
  } catch (error) {
    if (error.code === 'ENOENT') {
      res.statusCode = 404
      res.end(JSON.stringify({ error: 'guest not found' }))
    } else {
      res.statusCode = 500
      res.end(JSON.stringify({ error: 'server failed' }))
    }
  }
})

server.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`)
})