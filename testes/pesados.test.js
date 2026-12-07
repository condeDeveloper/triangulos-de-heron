// Perimetro ate 4000 pela busca (~3 s) e ate 1000 pelo juiz em BigInt. Roda uma vez, no job das tabelas.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { busca } from '../src/heron.js'
import { buscaPorLados } from '../src/juiz.js'
import { varredura, perimetros } from '../src/medidas.js'

test('ate 4000: contagens, os cinco perfeitos e o 724', { timeout: 900000 }, () => {
  const r = varredura(4000)
  assert.deepEqual([r.total, r.primitivos, r.primitivosSemAltura], [34731, 14512, 6143])
  assert.equal(r.perfeitos.length, 5)
  assert.deepEqual(r.quaseEquilateros, [4, 14, 52, 194, 724])
  assert.equal(r.mdcAreas, 6)
  assert.deepEqual(perimetros(r), { melhor: 235, onde: 3888, vazios: 449, ultimoVazio: 3998 })
})

test('o juiz por lados ate perimetro 1000', { timeout: 900000 }, () => {
  const a = new Set(); busca(1000, (x, y, z, area) => a.add([x, y, z].sort((p, q) => p - q).join(',') + ':' + area))
  const b = buscaPorLados(1000)
  assert.equal(b.length, 3946)
  for (const t of b) assert.ok(a.has(t.slice(0, 3).join(',') + ':' + t[3]))
})
