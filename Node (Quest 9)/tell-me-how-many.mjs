import { readdir } from 'node:fs/promises'

const path = process.argv[2] || '.'

const entries = await readdir(path)

console.log(entries.length)