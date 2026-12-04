import { readdir } from 'node:fs/promises'

const path = process.argv[2] || '.'

const files = await readdir(path)

const guests = files
  .map((file) => {
    const name = file.split('.')[0]          // remove the extension, if any
    const [firstName, lastName] = name.split('_')
    return `${lastName} ${firstName}`        // "Lastname Firstname"
  })
  .sort()

const result = guests
  .map((guest, i) => `${i + 1}. ${guest}`)
  .join('\n')

console.log(result)