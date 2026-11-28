const all = (obj) => {
  const keys = Object.keys(obj)
  const result = {}

  return new Promise((resolve, reject) => {
    if (keys.length === 0) return resolve(result)

    let remaining = keys.length

    keys.forEach((key) => {
      result[key] = undefined // reserve the key so the order matches the input

      Promise.resolve(obj[key]).then((value) => {
        result[key] = value
        if (--remaining === 0) resolve(result)
      }, reject)
    })
  })
}