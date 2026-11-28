const getJSON = async (path, params) => {
  const query = new URLSearchParams(params).toString()
  const url = query ? `${path}?${query}` : path

  const response = await fetch(url)
  if (!response.ok) throw Error(response.statusText)

  const body = await response.json()
  if (body.error) throw Error(body.error)

  return body.data
}