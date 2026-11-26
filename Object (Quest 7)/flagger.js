const flags = (obj) => {
  const { help, ...rest } = obj
  const names = Object.keys(rest)

  const alias = { h: 'help' }
  names.forEach((name) => {
    alias[name[0]] = name
  })

  const listed = help === undefined ? names : [].concat(help)

  const description = listed
    .map((name) => `-${name[0]}, --${name}: ${rest[name]}`)
    .join('\n')

  return { alias, description }
}