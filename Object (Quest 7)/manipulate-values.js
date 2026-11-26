const filterValues = (obj, fn) =>
  Object.fromEntries(Object.entries(obj).filter(([, value]) => fn(value)))

const mapValues = (obj, fn) =>
  Object.fromEntries(Object.entries(obj).map(([key, value]) => [key, fn(value)]))

const reduceValues = (obj, fn, initial) => {
  const values = Object.values(obj)
  return initial === undefined
    ? values.reduce(fn)
    : values.reduce(fn, initial)
}