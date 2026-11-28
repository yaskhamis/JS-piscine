const debounce = (func, wait) => {
  let timer

  return function (...args) {
    clearTimeout(timer)                       // cancel the previous pending call
    timer = setTimeout(() => {
      func.apply(this, args)                  // keep `this` and arguments
    }, wait)
  }
}

const opDebounce = (func, wait, { leading = false, trailing = true } = {}) => {
  let timer = null
  let pendingArgs = null
  let pendingThis = null

  return function (...args) {
    const callNow = leading && timer === null  // first call of a burst?

    if (timer !== null) clearTimeout(timer)

    if (callNow) {
      func.apply(this, args)                   // run immediately
      pendingArgs = null                       // nothing waiting for the trailing edge
    } else {
      pendingArgs = args                       // remember the latest call
      pendingThis = this
    }

    timer = setTimeout(() => {
      timer = null                             // burst is over, reset
      if (trailing && pendingArgs) {
        func.apply(pendingThis, pendingArgs)   // trailing call with latest args
      }
      pendingArgs = null
      pendingThis = null
    }, wait)
  }
}