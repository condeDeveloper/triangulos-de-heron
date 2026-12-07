import { test } from 'node:test'
import assert from 'node:assert/strict'
import { varredura, perimetros } from '../src/medidas.js'

const r = varredura(2000)

test('ate perimetro 2000: 11.861 triangulos, 5.265 primitivos', () => {
  assert.deepEqual([r.total, r.primitivos, r.isosceles, r.retangulos], [11861, 5265, 1009, 744])
})

test('toda area e multiplo de 6 e todo perimetro e par', () => {
  assert.deepEqual(r.areaMod6, [0])
  assert.equal(r.mdcAreas, 6)
  assert.equal(r.perimetroImpar, 0)
})

test('so cinco triangulos tem area igual ao perimetro', () => {
  assert.deepEqual(r.perfeitos, ['5,12,13', '6,25,29', '6,8,10', '7,15,20', '9,10,17'])
})

test('lados consecutivos: o do meio e 4, 14, 52, 194, e cada um e 4 vezes o anterior menos o de antes', () => {
  const q = r.quaseEquilateros
  assert.deepEqual(q, [4, 14, 52, 194])
  for (let i = 2; i < q.length; i++) assert.equal(q[i], 4 * q[i - 1] - q[i - 2])
})

test('primitivos sem altura inteira: o primeiro e (5, 29, 30), e sao 1.983 ate 2000', () => {
  assert.deepEqual(r.primeiroSemAltura, [5, 29, 30])
  assert.equal(r.primitivosSemAltura, 1983)
  assert.deepEqual([varredura(100).primitivosSemAltura, varredura(1000).primitivosSemAltura], [6, 585])
})

test('o perimetro campeao e os perimetros pares sem nenhum', () => {
  assert.deepEqual(perimetros(r), { melhor: 127, onde: 1764, vazios: 248, ultimoVazio: 1994 })
})
