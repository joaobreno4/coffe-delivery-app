import { useState } from 'react'
import { ShoppingCart } from 'lucide-react'

import type { Coffee } from '../../../../types/coffee'
import { QuantityInput } from '../../../../components/QuantityInput'
import { useCart } from '../../../../contexts/CartContext'

import {
  AddToCartButton,
  CardActions,
  CardFooter,
  CoffeeCardContainer,
  CoffeeDescription,
  CoffeeImage,
  CoffeeName,
  CoffeePrice,
  Tag,
  TagList,
} from './styles'

interface CoffeeCardProps {
  coffee: Coffee
}

export function CoffeeCard({ coffee }: CoffeeCardProps) {
  const [quantity, setQuantity] = useState(1)
  const { addCoffeeToCart } = useCart()

  function handleIncrease() {
    setQuantity((prev) => prev + 1)
  }

  function handleDecrease() {
    setQuantity((prev) => Math.max(1, prev - 1))
  }

  function handleAddToCart() {
    addCoffeeToCart({ ...coffee, quantity })
    setQuantity(1)
  }

  const formattedPrice = coffee.price.toLocaleString('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })

  return (
    <CoffeeCardContainer>
      <CoffeeImage src={coffee.image} alt={coffee.name} />

      <TagList>
        {coffee.tags.map((tag) => (
          <Tag key={tag}>{tag}</Tag>
        ))}
      </TagList>

      <CoffeeName>{coffee.name}</CoffeeName>
      <CoffeeDescription>{coffee.description}</CoffeeDescription>

      <CardFooter>
        <CoffeePrice>
          <span>R$</span>
          <strong>{formattedPrice}</strong>
        </CoffeePrice>

        <CardActions>
          <QuantityInput
            quantity={quantity}
            onIncrease={handleIncrease}
            onDecrease={handleDecrease}
          />

          <AddToCartButton
            type="button"
            onClick={handleAddToCart}
            aria-label={`Adicionar ${coffee.name} ao carrinho`}
          >
            <ShoppingCart size={22} />
          </AddToCartButton>
        </CardActions>
      </CardFooter>
    </CoffeeCardContainer>
  )
}
