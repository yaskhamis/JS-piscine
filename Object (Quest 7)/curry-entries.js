const defaultCurry = (defaults) => (obj) => ({ ...defaults, ...obj })

const mapCurry = (fn) => (obj) =>
  Object.fromEntries(Object.entries(obj).map((entry) => fn(entry)))

const reduceCurry = (fn) => (obj, initial) => {
  const entries = Object.entries(obj)
  return initial === undefined
    ? entries.reduce((acc, entry) => fn(acc, entry))
    : entries.reduce((acc, entry) => fn(acc, entry), initial)
}

const filterCurry = (fn) => (obj) =>
  Object.fromEntries(Object.entries(obj).filter((entry) => fn(entry)))

const reduceScore = (personnel, initial = 0) =>
  reduceCurry(
    (acc, [, person]) =>
      person.isForceUser
        ? acc + person.pilotingScore + person.shootingScore
        : acc
  )(personnel, initial)

const filterForce = (personnel) =>
  filterCurry(
    ([, person]) => person.isForceUser && person.shootingScore >= 80
  )(personnel)

const mapAverage = (personnel) =>
  mapCurry(([name, person]) => [
    name,
    {
      ...person,
      averageScore: (person.pilotingScore + person.shootingScore) / 2,
    },
  ])(personnel)