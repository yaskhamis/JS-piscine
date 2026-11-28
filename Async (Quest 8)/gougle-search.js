const queryServers = (serverName, q) =>
  Promise.race([
    getJSON(`/${serverName}?q=${q}`),
    getJSON(`/${serverName}_backup?q=${q}`),
  ])

const gougleSearch = (q) => {
  const servers = ['web', 'image', 'video']

  const search = Promise.all(servers.map((name) => queryServers(name, q))).then(
    (results) =>
      Object.fromEntries(servers.map((name, i) => [name, results[i]]))
  )

  const timer = new Promise((_, reject) =>
    setTimeout(() => reject(Error('timeout')), 80)
  )

  return Promise.race([search, timer])
}