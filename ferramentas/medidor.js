// Imprime as tabelas do README. Uso:
//   node ferramentas/medidor.js tudo 2000     uma varredura ate perimetro 2000 (~0,3 s)
//   node ferramentas/medidor.js tudo 8000     ate 8000 (pode passar de um minuto)
import { varredura, perimetros } from '../src/medidas.js'

const [qual = 'tudo', arg = '2000'] = process.argv.slice(2)
if (qual !== 'tudo') { console.log('tabela desconhecida:', qual); process.exit(1) }
const t = Date.now()
const P = Number(arg)
for (const p of [100, 1000, 2000, 4000, 8000].filter(x => x < P).concat(P)) {
  const r = varredura(p); const pp = perimetros(r)
  console.log([p, r.total, r.primitivos, r.isosceles, r.retangulos, r.primitivosSemAltura,
    (100 * r.primitivosSemAltura / r.primitivos).toFixed(2) + '%', pp.onde + ':' + pp.melhor, pp.vazios, pp.ultimoVazio].join(' | '))
}
const r = varredura(P)
console.log('perfeitos:', r.perfeitos.join('  '), '| lados consecutivos, o do meio:', r.quaseEquilateros.join(' '),
  '| area mod 6:', r.areaMod6.join(','), '| mdc das areas:', r.mdcAreas, '| perimetros impares:', r.perimetroImpar,
  '| primeiro primitivo sem altura inteira:', r.primeiroSemAltura.join(','))
console.log('(' + ((Date.now() - t) / 1000).toFixed(1) + ' s)')
