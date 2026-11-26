const pick = (obj, keys) => {
  const list = [].concat(keys)
  return Object.fromEntries(
    Object.entries(obj).filter(([key]) => list.includes(key))
  )
}

const omit = (obj, keys) => {
  const list = [].concat(keys)
  return Object.fromEntries(
    Object.entries(obj).filter(([key]) => !list.includes(key))
  )
}