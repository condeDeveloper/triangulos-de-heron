// O juiz: anda pelos LADOS, a <= b <= c com a + b > c, e aplica a formula de Heron do jeito
// do livro, 16 * area^2 = (a+b+c)(-a+b+c)(a-b+c)(a+b-c), sem semiperimetro nem x, y, z.
// Em BigInt, para nao depender de o produto caber no double.

function raizBig (n) {
  if (n < 0n) return -1n
  if (n < 2n) return n
  let x = BigInt(Math.floor(Math.sqrt(Number(n))))
  while (x * x > n) x--
  while ((x + 1n) * (x + 1n) <= n) x++
  return x * x === n ? x : -1n
}

export function buscaPorLados (P) {
  const out = []
  for (let c = 1; c <= P; c++) {
    for (let b = 1; b <= c; b++) {
      for (let a = Math.max(1, c - b + 1); a <= b && a + b + c <= P; a++) {
        const p = BigInt(a + b + c) * BigInt(-a + b + c) * BigInt(a - b + c) * BigInt(a + b - c)
        const r = raizBig(p)
        if (r < 0n || r % 4n !== 0n) continue
        out.push([a, b, c, Number(r / 4n)])
      }
    }
  }
  return out
}
