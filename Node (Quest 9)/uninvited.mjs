import { createServer } from 'node:http'
import { writeFile } from 'node:fs/promises'
import { join } from 'node:path'

const PORT = 5000

const server = createServer(async (req, res) => {
  res.setHeader('Content-Type', 'application/json')

  try {
    const name = decodeURIComponent(req.url.slice(1))

    let body = ''
    for await (const chunk of req) {
      body += chunk
    }

    await writeFile(join('guests', `${name}.json`), body)

    res.statusCode = 201
    res.end(body)
  } catch (error) {
    res.statusCode = 500
    res.end(JSON.stringify({ error: 'server failed' }))
  }
})

server.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`)
})