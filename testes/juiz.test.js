import { test } from 'node:test'
import assert from 'node:assert/strict'
import { busca } from '../src/heron.js'
import { buscaPorLados } from '../src/juiz.js'

const chave = (a, b, c, area) => [a, b, c].sort((x, y) => x - y).join(',') + ':' + area

test('x, y, z e lados com Heron em BigInt acham os mesmos triangulos ate perimetro 500', () => {
  const a = new Set(); busca(500, (...t) => a.add(chave(...t)))
  const b = new Set(buscaPorLados(500).map(t => chave(...t)))
  assert.equal(a.size, b.size)
  for (const x of a) assert.ok(b.has(x), x)
})

test('o juiz conhece o 3-4-5 e recusa o 2-3-4', () => {
  const l = buscaPorLados(12).map(t => t.join(','))
  assert.deepEqual(l, ['3,4,5,6'])
})
