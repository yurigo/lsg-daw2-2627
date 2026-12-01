export interface Restaurant {
  id: number | string
  name: string
  menus?: number[]
}

export const restaurants: Restaurant[] = [
  { id: 1, name: 'Bocatas la salle', menus: [1, 2] },
  { id: 2, name: 'Shushi la salle', menus: [3] },
  { id: 'A', name: 'Pizzeria la salle' },
]
