// As contas que viram tabela no README, a partir de uma busca.

import { busca, primitivo, alturaInteira } from './heron.js'

const mdc = (a, b) => { while (b) [a, b] = [b, a % b]; return a }

export function varredura (P) {
  const r = {
    P, total: 0, primitivos: 0, isosceles: 0, retangulos: 0, primitivosSemAltura: 0, primeiroSemAltura: null,
    areaMod6: new Set(), perimetroImpar: 0, perfeitos: [], quaseEquilateros: [], porPerimetro: new Map(),
    mdcAreas: 0
  }
  busca(P, (a, b, c, area) => {
    r.total++
    const per = a + b + c
    r.porPerimetro.set(per, (r.porPerimetro.get(per) || 0) + 1)
    if (per % 2) r.perimetroImpar++
    r.areaMod6.add(area % 6)
    r.mdcAreas = mdc(r.mdcAreas, area)
    if (a === b || b === c) r.isosceles++
    if (a * a + b * b === c * c) r.retangulos++
    if (area === per) r.perfeitos.push([a, b, c].sort((x, y) => x - y).join(','))
    if (b === a + 1 && c === b + 1) r.quaseEquilateros.push(b)
    if (primitivo(a, b, c)) {
      r.primitivos++
      if (!alturaInteira(a, b, c, area)) {
        r.primitivosSemAltura++
        const t = [a, b, c].sort((x, y) => x - y)
        if (!r.primeiroSemAltura || t[0] + t[1] + t[2] < r.primeiroSemAltura[0] + r.primeiroSemAltura[1] + r.primeiroSemAltura[2]) r.primeiroSemAltura = t
      }
    }
  })
  r.perfeitos.sort()
  r.quaseEquilateros.sort((x, y) => x - y)
  r.areaMod6 = [...r.areaMod6].sort()
  return r
}

// O perimetro com mais triangulos de Heron ate P, e quantos perimetros pares nao tem nenhum.
export function perimetros (r) {
  let melhor = 0; let onde = 0; let vazios = 0; let ultimoVazio = 0
  for (let p = 2; p <= r.P; p += 2) {
    const c = r.porPerimetro.get(p) || 0
    if (c > melhor) { melhor = c; onde = p }
    if (c === 0) { vazios++; ultimoVazio = p }
  }
  return { melhor, onde, vazios, ultimoVazio }
}
