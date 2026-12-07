// Triangulos de Heron: lados inteiros e area inteira.
//
// Com s o semiperimetro e x = s - a, y = s - b, z = s - c, a formula de Heron vira
// area^2 = s * x * y * z, com s = x + y + z e os lados a = y + z, b = x + z, c = x + y.
// Num triangulo de Heron o perimetro e sempre par (16 * area^2 e o produto de quatro fatores com
// a mesma paridade do perimetro), entao x, y e z sao inteiros positivos. A busca anda por
// x >= y >= z >= 1 com x + y + z <= perimetro/2 e confere se s*x*y*z e um quadrado perfeito.
// Ate perimetro 4000 o produto fica abaixo de 2^53.

export function raizExata (n) {
  const r = Math.round(Math.sqrt(n))
  return r * r === n ? r : -1
}

const mdc = (a, b) => { while (b) [a, b] = [b, a % b]; return a }

// Chama visita(a, b, c, area) para todo triangulo de Heron com perimetro <= P, com a <= b <= c.
export function busca (P, visita) {
  const S = Math.floor(P / 2)
  let total = 0
  for (let x = 1; x <= S; x++) {
    for (let y = 1; y <= x && x + y < S; y++) {
      for (let z = 1; z <= y && x + y + z <= S; z++) {
        const s = x + y + z
        const r = raizExata(s * x * y * z)
        if (r < 0) continue
        total++
        if (visita) visita(y + z, x + z, x + y, r)
      }
    }
  }
  return total
}

// O triangulo e primitivo quando os tres lados nao tem fator comum.
export function primitivo (a, b, c) { return mdc(mdc(a, b), c) === 1 }

// Alguma altura inteira? A altura sobre o lado L e 2 * area / L.
export function alturaInteira (a, b, c, area) {
  return [a, b, c].some(L => (2 * area) % L === 0)
}
