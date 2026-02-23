export function pickRandom<T>(array: T[]): T {
  const i: number = Math.floor(Math.random() * array.length)

  return array[i]
}
