import { writeFile } from 'node:fs/promises'

const input = process.argv[2]

const result = input
  .split(' ')
  .map((word) => {
    const mid = Math.ceil(word.length / 2)
    return word.slice(mid) + word.slice(0, mid)
  })
  .join(' ')

await writeFile('verydisco-forever.txt', result)