const opThrottle = (func, wait, { leading = false, trailing = false } = {}) => {
  let timer = null
  let lastArgs = null
  let lastThis = null

  const startTimer = () => {
    timer = setTimeout(() => {
      timer = null
      if (trailing && lastArgs) {
        const args = lastArgs
        const ctx = lastThis
        lastArgs = lastThis = null
        func.apply(ctx, args)
        startTimer()
      }
    }, wait)
  }

  return function (...args) {
    if (timer === null) {
      if (leading) {
        func.apply(this, args)
      } else {
        lastArgs = args
        lastThis = this
      }
      startTimer()
    } else {
      lastArgs = args
      lastThis = this
    }
  }
}

const throttle = (func, wait) =>
  opThrottle(func, wait, { leading: true, trailing: true })