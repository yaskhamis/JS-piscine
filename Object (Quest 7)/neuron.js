const neuron = (lines) => {
  const result = {}

  for (const line of lines) {
    const [, category, text, response] =
      line.match(/^(\w+):\s*(.*?)\s*- Response:\s*(.*)$/)

    const group = category.toLowerCase()        // 'questions'
    const singular = group.replace(/s$/, '')    // 'question'
    const key = text
      .toLowerCase()
      .replace(/[^\w\s]/g, '')                  // remove ? ! , etc.
      .trim()
      .replace(/\s+/g, '_')                     // spaces -> underscores

    if (!result[group]) result[group] = {}
    if (!result[group][key]) {
      result[group][key] = { [singular]: text, responses: [] }
    }
    result[group][key].responses.push(response)
  }

  return result
}