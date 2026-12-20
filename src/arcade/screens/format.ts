export function chance(size: number): string {
  const percent = 100 / size
  return `${Number.isInteger(percent) ? percent : percent.toFixed(2)}%`
}
