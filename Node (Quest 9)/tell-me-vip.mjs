import { readdir, readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'

const dir = process.argv[2] || '.'

const files = await readdir(dir)

const guests = await Promise.all(
  files.map(async (file) => {
    const content = await readFile(join(dir, file), 'utf8')
    const { answer } = JSON.parse(content)

    const [firstName, lastName] = file.split('.')[0].split('_')
    return { answer, name: `${lastName} ${firstName}` }
  })
)

const result = guests
  .filter(({ answer }) => answer.toLowerCase() === 'yes')
  .map(({ name }) => name)
  .sort()
  .map((name, i) => `${i + 1}. ${name}`)
  .join('\n')

await writeFile('vip.txt', result)
console.log(result)