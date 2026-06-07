export interface Coffee {
  id: string
  tags: string[]
  name: string
  description: string
  price: number
  image: string
}

export interface CartItem extends Coffee {
  quantity: number
}
