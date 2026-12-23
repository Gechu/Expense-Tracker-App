import type { FormulaToken } from '../api/widgets'

const isOp = (token: FormulaToken | undefined, ...values: string[]) =>
  token?.kind === 'op' && values.includes(token.value)

/** Usuwa z formuły pole/liczbę spod `index` razem ze znakiem przed nim, tak żeby
   wyrażenie nadal miało sens. Na początku formuły (lub nawiasu) znaku przed nie
   ma, więc znika ten po - poza minusem, który zostaje (A − B bez A to −B). */
export function removeOperand(tokens: FormulaToken[], index: number): FormulaToken[] {
  return removeRange(tokens, index, index + 1)
}

function removeRange(tokens: FormulaToken[], from: number, to: number): FormulaToken[] {
  let start = from
  let end = to
  // minus negujący (na początku albo po innym znaku) należy do usuwanej wartości
  if (isOp(tokens[start - 1], '-') && (start === 1 || isOp(tokens[start - 2], '+', '-', '*', '/', '('))) {
    start -= 1
  }
  if (isOp(tokens[start - 1], '+', '-', '*', '/')) start -= 1
  else if (isOp(tokens[end], '+', '*', '/')) end += 1

  const result = [...tokens.slice(0, start), ...tokens.slice(end)]
  // pusty nawias "()" znika tak samo jak zwykła wartość
  const empty = result.findIndex((token, i) => isOp(token, '(') && isOp(result[i + 1], ')'))
  return empty === -1 ? result : removeRange(result, empty, empty + 2)
}
