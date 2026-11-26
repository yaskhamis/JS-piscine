const isObject = (v) => typeof v === 'object' && v !== null && !Array.isArray(v)

const fusion = (a, b) => {
  const result = { ...a }

  for (const key of Object.keys(b)) {
    const x = a[key]
    const y = b[key]

    if (!Object.prototype.hasOwnProperty.call(a, key)) {
      result[key] = y
    } else if (Array.isArray(x) && Array.isArray(y)) {
      result[key] = [...x, ...y]
    } else if (typeof x === 'string' && typeof y === 'string') {
      result[key] = x + ' ' + y
    } else if (typeof x === 'number' && typeof y === 'number') {
      result[key] = x + y
    } else if (isObject(x) && isObject(y)) {
      result[key] = fusion(x, y)
    } else {
      result[key] = y // type mismatch: second object wins
    }
  }

  return result
}