const interpolation = ({ step, start, end, callback, duration }) => {
  const distance = (end - start) / step
  const delay = duration / step

  for (let i = 0; i < step; i++) {
    setTimeout(() => {
      callback([start + distance * i, delay * (i + 1)])
    }, delay * (i + 1))
  }
}