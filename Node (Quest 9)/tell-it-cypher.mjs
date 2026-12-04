import { readFile, writeFile } from 'node:fs/promises'

const [file, mode, newName] = process.argv.slice(2)

const content = await readFile(file, 'utf8')

if (mode === 'encode') {
  const result = Buffer.from(content).toString('base64')
  await writeFile(newName || 'cypher.txt', result)
} else if (mode === 'decode') {
  const result = Buffer.from(content, 'base64').toString('utf8')
  await writeFile(newName || 'clear.txt', result)
}