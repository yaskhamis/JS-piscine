const pronouns = ['i', 'you', 'he', 'she', 'it', 'they', 'we']

const pronoun = (str) => {
  const words = str.match(/[\w']+/g) || []
  const result = {}

  words.forEach((w, i) => {
    const p = w.toLowerCase()
    if (!pronouns.includes(p)) return

    if (!result[p]) result[p] = { word: [], count: 0 }
    result[p].count++

    const next = words[i + 1]
    if (next && !pronouns.includes(next.toLowerCase())) {
      result[p].word.push(next)
    }
  })

  return result
}