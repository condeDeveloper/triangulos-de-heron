# Triângulos de Heron

Triângulos com lados inteiros e área inteira, todos, até perímetro 4000, em Node puro, sem dependência nenhuma. O 3-4-5 é o primeiro, com área 6. O 13-14-15, com área 84, é o mais famoso que não tem ângulo reto.

---

## Os quatro achados

**1. Até perímetro 4000 há 34.731 triângulos de Heron, e 14.512 são primitivos.** Primitivo é quando os três lados não têm fator comum. Até 2000 são 11.861, e uma busca independente pelos lados, com a fórmula de Heron em BigInt, acha exatamente o mesmo conjunto até perímetro 1000.

**2. Toda área é múltiplo de 6 e todo perímetro é par, sem exceção.** Nos 34.731 triângulos, o máximo divisor comum das áreas é 6, e nenhum perímetro é ímpar. O perímetro que mais aparece até 4000 é 3888, com 235 triângulos diferentes. Ao mesmo tempo, 449 perímetros pares não têm nenhum, e o último deles é 3998.

**3. Só cinco triângulos têm área igual ao perímetro, e todos aparecem antes do perímetro 70.** São (5, 12, 13), (6, 8, 10), (6, 25, 29), (7, 15, 20) e (9, 10, 17). Até 4000 não aparece mais nenhum. Os de lados consecutivos (n − 1, n, n + 1) têm o lado do meio igual a 4, 14, 52, 194 e 724: cada um é 4 vezes o anterior menos o de antes.

**4. Cada vez mais primitivos não podem ser cortados em dois triângulos retângulos de lados inteiros.** Um triângulo de Heron com alguma altura inteira se corta nela em dois triângulos pitagóricos. O primeiro primitivo sem nenhuma altura inteira é (5, 29, 30). A fatia dos primitivos assim é 12,24% até perímetro 100, 31,55% até 1000, 37,66% até 2000 e 42,33% até 4000, e continua subindo.

---

## A tabela

Tudo sai de `node ferramentas/medidor.js tudo 4000` e está preso em `testes/`.

| perímetro até | triângulos | primitivos | isósceles | retângulos | primitivos sem altura inteira | fatia | perímetro campeão | perímetros pares vazios | o último vazio |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 100 | 78 | 49 | 24 | 17 | 6 | 12,24% | 84 (8) | 21 | 94 |
| 1.000 | 3.946 | 1.854 | 431 | 325 | 585 | 31,55% | 972 (81) | 140 | 998 |
| 2.000 | 11.861 | 5.265 | 1.009 | 744 | 1.983 | 37,66% | 1.764 (127) | 248 | 1.994 |
| 4.000 | 34.731 | 14.512 | 2.287 | 1.687 | 6.143 | 42,33% | 3.888 (235) | 449 | 3.998 |

---

## Como funciona

Com s o semiperímetro e x = s − a, y = s − b, z = s − c, a fórmula de Heron vira

área² = s·x·y·z, com s = x + y + z,

e os lados voltam como a = y + z, b = x + z, c = x + y. Como o perímetro de um triângulo de Heron é sempre par, x, y e z são inteiros positivos. `src/heron.js` anda por x ≥ y ≥ z ≥ 1 com x + y + z até a metade do perímetro e confere se s·x·y·z é um quadrado perfeito. Até perímetro 4000 o produto fica abaixo de 2^53, e o `double` basta.

---

## Os juízes

**Os lados.** `src/juiz.js` anda pelos lados a ≤ b ≤ c com a + b > c, calcula 16·área² = (a + b + c)(−a + b + c)(a − b + c)(a + b − c) em BigInt, e confere se é quadrado de um múltiplo de 4. Não usa semiperímetro, nem x, y, z. Até perímetro 500 roda em todo teste, e até 1000 no job das tabelas do CI: o conjunto de triângulos, com área, é o mesmo da busca.

**As contas conhecidas.** O 3-4-5 é o único até perímetro 12, e (5, 29, 30) é o exemplo de livro de triângulo de Heron sem altura inteira.

---

## O que as medidas me corrigiram

Nada quebrou: a busca por x, y, z e a busca pelos lados acharam os mesmos triângulos de primeira.

Uma medida de tempo saiu torta e ficou fora da tabela. A busca até 2000 levou 0,3 s e até 4000 levou 2,3 s, oito vezes mais, como se espera de três laços. Até 6000 levou 29,6 s, treze vezes mais por um perímetro só 1,5 vez maior, e até 8000 levou 77 s. Eu esperava 7,7 s e 18 s. Não medi a causa, e a tabela vai até 4000.

---

## Como usar

Node 20 ou mais novo. Sem dependência.

```bash
npm test                                  # os leves; pesados.test.js leva uns 3 s
node ferramentas/medidor.js tudo 2000
node ferramentas/medidor.js tudo 4000
node exemplos/uso.js
```

```js
import { busca } from 'triangulos-de-heron'

busca(50)                                        // 20
busca(30, (a, b, c, area) => console.log(a, b, c, area))
```

## Os arquivos

- `src/heron.js`: a busca por x, y, z, a raiz exata, primitivo e altura inteira.
- `src/juiz.js`: a busca pelos lados com Heron em BigInt.
- `src/medidas.js`: a varredura e os perímetros.
- `ferramentas/medidor.js`: imprime a tabela.
- `testes/`: 13 testes; perímetro 4000 e o juiz até 1000 ficam em `pesados.test.js`.

## Licença

MIT.
