const retry = (count, callback) => {
  return async function (...args) {
    let attempts = 0
    while (true) {
      try {
        return await callback(...args)
      } catch (err) {
        attempts++
        if (attempts > count) throw err
      }
    }
  }
}

const timeout = (delay, callback) => {
  return function (...args) {
    return Promise.race([
      callback(...args),
      new Promise((_, reject) =>
        setTimeout(() => reject(Error('timeout')), delay)
      ),
    ])
  }
}