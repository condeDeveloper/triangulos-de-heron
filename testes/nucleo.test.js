import { test } from 'node:test'
import assert from 'node:assert/strict'
import { busca, raizExata, primitivo, alturaInteira } from '../src/heron.js'

test('os 20 triangulos de Heron com perimetro ate 50', () => {
  const l = []
  busca(50, (a, b, c, area) => l.push([a, b, c].sort((x, y) => x - y).concat(area).join(',')))
  assert.equal(l.length, 20)
  for (const t of ['3,4,5,6', '5,5,6,12', '5,5,8,12', '13,14,15,84', '4,13,15,24', '7,15,20,42']) assert.ok(l.includes(t), t)
})

test('raiz exata', () => {
  assert.deepEqual([0, 1, 2, 4, 15, 16, 1e12, 1e12 + 1].map(raizExata), [0, 1, -1, 2, -1, 4, 1e6, -1])
})

test('(5, 29, 30) e primitivo e nao tem altura inteira; (13, 14, 15) tem', () => {
  assert.ok(primitivo(5, 29, 30))
  assert.ok(!alturaInteira(5, 29, 30, 72))
  assert.ok(alturaInteira(13, 14, 15, 84)) // a altura sobre o 14 e 12
})
