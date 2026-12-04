import { readFile, writeFile, rm } from 'node:fs/promises'

const [file, command, elem, rawQty] = process.argv.slice(2)

const help = `Commands:
- create: takes a filename as argument and create it (should have \`.json\` extension specified)
- delete: takes a filename as argument and delete it
- add: takes a filename, an element and optionally a quantity (default 1) and adds it to the list. A negative quantity behaves like rm
- rm: takes a filename, an element and optionally a quantity and removes it from the list (the whole entry if no quantity). A negative quantity behaves like add
- ls: takes a filename and prints the list (also the default when only a filename is given)
- help: prints all the available commands`

const load = async () => {
  try {
    return JSON.parse(await readFile(file, 'utf8'))
  } catch (error) {
    if (error.code === 'ENOENT') return {}
    throw error
  }
}

const save = (list) => writeFile(file, JSON.stringify(list, null, 2))

// add n to an entry (n can be negative); remove the entry if it reaches 0 or less
const change = (list, name, n) => {
  const value = (list[name] ?? 0) + n
  if (value > 0) list[name] = value
  else delete list[name]
}

if (!file || file === 'help' || !command || command === 'help') {
  console.log(help)
} else if (command === 'create') {
  await save({})
} else if (command === 'delete') {
  await rm(file, { force: true })
} else if (command === 'ls') {
  const list = await load()
  const entries = Object.entries(list)
  if (entries.length === 0) {
    console.log('Empty list.')
  } else {
    console.log(entries.map(([name, n]) => `- ${name} (${n})`).join('\n'))
  }
} else if (command === 'add') {
  if (!elem) {
    console.error('No elem specified.')
  } else {
    const n = rawQty === undefined || isNaN(Number(rawQty)) ? 1 : Number(rawQty)
    const list = await load()
    change(list, elem, n)
    await save(list)
  }
} else if (command === 'rm') {
  if (!elem) {
    console.error('No elem specified.')
  } else {
    const list = await load()
    if (rawQty === undefined) {
      delete list[elem]
      await save(list)
    } else if (isNaN(Number(rawQty))) {
      console.error('Unexpected request: nothing has been removed')
    } else {
      change(list, elem, -Number(rawQty))
      await save(list)
    }
  }
} else {
  console.log(help)
}