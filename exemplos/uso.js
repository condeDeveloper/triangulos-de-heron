// node exemplos/uso.js
import { busca } from '../src/index.js'

busca(60, (a, b, c, area) => console.log(`${[a, b, c].sort((x, y) => x - y).join(', ')}: area ${area}`))
