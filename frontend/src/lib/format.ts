const numberFormat = new Intl.NumberFormat('pl-PL', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

export function formatAmount(value: string | number): string {
  return numberFormat.format(Number(value))
}

/** Backend zwraca datę jako "YYYY-MM-DD" - tu tylko zamiana na "DD.MM.YYYY" */
export function formatDate(value: string): string {
  const [year, month, day] = value.split('-')
  if (!year || !month || !day) return value
  return `${day}.${month}.${year}`
}

const dateFormat = new Intl.DateTimeFormat('pl-PL', { day: '2-digit', month: '2-digit', year: 'numeric' })
const timeFormat = new Intl.DateTimeFormat('pl-PL', { hour: '2-digit', minute: '2-digit', second: '2-digit' })

/** Backend zwraca moment jako ISO z offsetem (UTC) - tu zamiana na datę i
 * godzinę w strefie czasowej przeglądarki, nie serwera. */
export function formatDateTime(iso: string): { date: string; time: string } {
  const value = new Date(iso)
  return { date: dateFormat.format(value), time: timeFormat.format(value) }
}
