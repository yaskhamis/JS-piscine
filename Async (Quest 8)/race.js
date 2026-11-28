const race = (promises) =>
  new Promise((resolve, reject) => {
    promises.forEach((p) => Promise.resolve(p).then(resolve, reject))
  })

const some = (promises, count) =>
  new Promise((resolve, reject) => {
    if (promises.length === 0 || count < 1) return resolve([])

    const results = []

    promises.forEach((p, index) => {
      Promise.resolve(p).then((value) => {
        if (results.length < count) {
          results.push({ index, value })
          if (results.length === count) {
            resolve(
              results.sort((a, b) => a.index - b.index).map((r) => r.value)
            )
          }
        }
      }, reject)
    })
  })