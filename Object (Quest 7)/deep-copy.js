const deepCopy = (value) => {
  if (Array.isArray(value)) return value.map(deepCopy)

  if (Object.prototype.toString.call(value) === '[object Object]') {
    return Object.fromEntries(
      Object.entries(value).map(([key, val]) => [key, deepCopy(val)])
    )
  }

  return value // primitives, functions, RegExp, Date, etc.
}