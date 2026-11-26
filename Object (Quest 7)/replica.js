const isPlainObject = (v) => Object.prototype.toString.call(v) === '[object Object]'

const replica = (target, ...sources) => {
  for (const source of sources) {
    for (const [key, value] of Object.entries(source)) {
      if (isPlainObject(value)) {
        // merge into the existing object if there is one, otherwise start fresh
        target[key] = replica(isPlainObject(target[key]) ? target[key] : {}, value)
      } else if (Array.isArray(value)) {
        target[key] = value.map((item) =>
          isPlainObject(item) ? replica({}, item) : item
        )
      } else {
        target[key] = value
      }
    }
  }
  return target
}