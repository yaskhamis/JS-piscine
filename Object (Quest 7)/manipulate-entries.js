const filterEntries = (obj, fn) =>
  Object.fromEntries(Object.entries(obj).filter((entry) => fn(entry)))

const mapEntries = (obj, fn) =>
  Object.fromEntries(Object.entries(obj).map((entry) => fn(entry)))

const reduceEntries = (obj, fn, initial) => {
  const entries = Object.entries(obj)
  return initial === undefined
    ? entries.reduce((acc, entry) => fn(acc, entry))
    : entries.reduce((acc, entry) => fn(acc, entry), initial)
}

// removes floating-point noise (e.g. 1921.3999999999999 -> 1921.4)
const round = (n) => Math.round(n * 1e10) / 1e10

const cartTotal = (cart) =>
  mapEntries(cart, ([item, grams]) => [
    item,
    mapEntries(nutritionDB[item], ([nutrient, per100]) => [
      nutrient,
      round((per100 * grams) / 100),
    ]),
  ])

const totalCalories = (cart) =>
  round(
    reduceEntries(cartTotal(cart), (acc, [, facts]) => acc + facts.calories, 0)
  )

const lowCarbs = (cart) =>
  filterEntries(
    cart,
    ([item, grams]) => cartTotal({ [item]: grams })[item].carbs < 50
  )