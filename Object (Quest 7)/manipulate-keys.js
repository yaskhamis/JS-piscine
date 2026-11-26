const filterKeys = (obj, fn) =>
  Object.fromEntries(Object.entries(obj).filter(([key]) => fn(key)))

const mapKeys = (obj, fn) =>
  Object.fromEntries(Object.entries(obj).map(([key, value]) => [fn(key), value]))

const reduceKeys = (obj, fn, initial) => {
  const keys = Object.keys(obj)
  return initial === undefined
    ? keys.reduce(fn)
    : keys.reduce(fn, initial)
}