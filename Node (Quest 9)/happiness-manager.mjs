import { readdir, readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'

const [dir, outFile] = process.argv.slice(2)

// 1. read every guest file and keep the VIPs
const files = await readdir(dir)

const guests = await Promise.all(
  files
    .filter((file) => file.endsWith('.json'))
    .map(async (file) => JSON.parse(await readFile(join(dir, file), 'utf8')))
)

const vips = guests.filter(
  ({ answer }) => String(answer).toLowerCase() === 'yes'
)

if (vips.length === 0) {
  console.log('No one is coming.')
} else {
  // 2. count how many VIPs chose each drink / food
  const count = (field, ...values) =>
    vips.filter((vip) => values.includes(String(vip[field]).toLowerCase()))
      .length

  const iceTea = count('drink', 'iced-tea', 'iced tea', 'ice-tea', 'ice tea')
  const sparkling = count('drink', 'sparkling-water', 'sparkling water', 'sparkling')
  const water = count('drink', 'water')
  const soft = count('drink', 'soft', 'softs')

  const veggies = count('food', 'veggie', 'veggies', 'vegan', 'vegans')
  const carnivores = count('food', 'carnivore', 'carnivores')
  const fish = count('food', 'fish')
  const omnivores = count('food', 'everything', 'omnivore', 'omnivores')

  // 3. build the list, skipping empty categories
  const list = {}
  const set = (key, value) => {
    if (value > 0) list[key] = value
  }

  set('iced-tea-bottles', Math.ceil(iceTea / 6))
  set('sparkling-water-bottles', Math.ceil(sparkling / 4))
  set('water-bottles', Math.ceil(water / 4))
  set('soft-bottles', Math.ceil(soft / 4))

  const groups = Math.ceil(veggies / 3)
  set('eggplants', groups)
  set('courgettes', groups)
  set('mushrooms', veggies) // 3 mushrooms per 3 VIPs = 1 per VIP
  set('hummus', groups)

  set('burgers', carnivores)
  set('sardines', fish)
  set('kebabs', omnivores)
  set('potatoes', vips.length)

  // 4. merge with the existing file, if any (new values replace old ones)
  let existing = {}
  try {
    existing = JSON.parse(await readFile(outFile, 'utf8'))
  } catch (error) {
    // file doesn't exist yet: it will be created
  }

  await writeFile(outFile, JSON.stringify({ ...existing, ...list }, null, 2))
}