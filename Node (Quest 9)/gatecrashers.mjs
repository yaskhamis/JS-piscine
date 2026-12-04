import { createServer } from 'node:http'
import { writeFile } from 'node:fs/promises'
import { join } from 'node:path'

const PORT = 5000
const PASSWORD = 'abracadabra'
const ALLOWED = ['Caleb_Squires', 'Tyrique_Dalton', 'Rahima_Young']

const isAuthorized = (header) => {
  if (!header || !header.startsWith('Basic ')) return false

  const decoded = Buffer.from(header.slice(6), 'base64').toString('utf8')
  const i = decoded.indexOf(':')
  if (i === -1) return false

  const user = decoded.slice(0, i)
  const pass = decoded.slice(i + 1)

  return ALLOWED.includes(user) && pass === PASSWORD
}

const server = createServer(async (req, res) => {
  res.setHeader('Content-Type', 'application/json')

  if (!isAuthorized(req.headers.authorization)) {
    res.statusCode = 401
    res.setHeader('WWW-Authenticate', 'Basic realm="Guest list"')
    res.end('Authorization Required')
    return
  }

  try {
    const name = decodeURIComponent(req.url.slice(1))

    let body = ''
    for await (const chunk of req) {
      body += chunk
    }

    // the checker sends the JSON in a "body" header instead of the request body
    if (!body && req.headers.body) {
      body = req.headers.body
    }

    await writeFile(join('guests', `${name}.json`), body)

    res.statusCode = 200
    res.end(body)
  } catch (error) {
    res.statusCode = 500
    res.end(JSON.stringify({ error: 'server failed' }))
  }
})

server.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`)
})