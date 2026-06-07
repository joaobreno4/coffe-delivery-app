import type { Coffee } from '../types/coffee'

export const coffees: Coffee[] = [
  {
    id: 'tradicional',
    tags: ['Tradicional'],
    name: 'Expresso Tradicional',
    description: 'O tradicional café feito com água quente e grãos moídos',
    price: 9.9,
    image: '/coffees/tradicional.svg',
  },
  {
    id: 'americano',
    tags: ['Tradicional'],
    name: 'Expresso Americano',
    description: 'Expresso diluído, menos intenso que o tradicional',
    price: 9.9,
    image: '/coffees/americano.svg',
  },
  {
    id: 'cremoso',
    tags: ['Tradicional'],
    name: 'Expresso Cremoso',
    description: 'Café expresso tradicional com espuma cremosa',
    price: 9.9,
    image: '/coffees/cremoso.svg',
  },
  {
    id: 'gelado',
    tags: ['Tradicional', 'Gelado'],
    name: 'Expresso Gelado',
    description: 'Bebida preparada com café expresso e cubos de gelo',
    price: 9.9,
    image: '/coffees/gelado.svg',
  },
  {
    id: 'com-leite',
    tags: ['Tradicional', 'Com Leite'],
    name: 'Café com Leite',
    description: 'Meio a meio de expresso tradicional com leite vaporizado',
    price: 14.9,
    image: '/coffees/com-leite.svg',
  },
  {
    id: 'latte',
    tags: ['Tradicional', 'Com Leite'],
    name: 'Latte',
    description:
      'Uma dose de café expresso com o dobro de leite e espuma cremosa',
    price: 19.9,
    image: '/coffees/latte.svg',
  },
  {
    id: 'capuccino',
    tags: ['Tradicional', 'Com Leite'],
    name: 'Capuccino',
    description:
      'Bebida com canela feita de doses iguais de café, leite e espuma',
    price: 19.9,
    image: '/coffees/capuccino.svg',
  },
  {
    id: 'macchiato',
    tags: ['Tradicional', 'Com Leite'],
    name: 'Macchiato',
    description:
      'Café expresso misturado com um pouco de leite quente e espuma',
    price: 9.9,
    image: '/coffees/macchiato.svg',
  },
  {
    id: 'mochaccino',
    tags: ['Tradicional', 'Com Leite'],
    name: 'Mochaccino',
    description: 'Café expresso com calda de chocolate, pouco leite e espuma',
    price: 19.9,
    image: '/coffees/mochaccino.svg',
  },
]
