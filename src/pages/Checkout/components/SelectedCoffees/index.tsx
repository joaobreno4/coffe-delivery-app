import { Trash } from 'lucide-react'

import { useCart } from '../../../../contexts/CartContext'
import { QuantityInput } from '../../../../components/QuantityInput'

import {
  CartItemList,
  CartItemRow,
  ConfirmButton,
  ItemActions,
  ItemDetails,
  ItemImage,
  ItemName,
  ItemPrice,
  OrderTotalsWrapper,
  RemoveButton,
  TotalLabel,
  TotalRow,
  TotalValue,
} from './styles'

const DELIVERY_FEE = 3.5

interface SelectedCoffeesProps {
  onConfirmOrder: () => void
}

export function SelectedCoffees({ onConfirmOrder }: SelectedCoffeesProps) {
  const { cartItems, cartItemsTotal, removeCartItem, changeCartItemQuantity } =
    useCart()

  const orderTotal = cartItemsTotal + DELIVERY_FEE

  function formatBRL(value: number): string {
    return value.toLocaleString('pt-BR', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })
  }

  return (
    <>
      <CartItemList>
        {cartItems.map((item) => (
          <CartItemRow key={item.id}>
            <ItemImage src={item.image} alt={item.name} />

            <ItemDetails>
              <ItemName>{item.name}</ItemName>

              <ItemActions>
                <QuantityInput
                  quantity={item.quantity}
                  onIncrease={() =>
                    changeCartItemQuantity(item.id, 'increase')
                  }
                  onDecrease={() =>
                    changeCartItemQuantity(item.id, 'decrease')
                  }
                />

                <RemoveButton
                  type="button"
                  onClick={() => removeCartItem(item.id)}
                  aria-label={`Remover ${item.name} do carrinho`}
                >
                  <Trash size={16} />
                  Remover
                </RemoveButton>
              </ItemActions>
            </ItemDetails>

            <ItemPrice>R$ {formatBRL(item.price * item.quantity)}</ItemPrice>
          </CartItemRow>
        ))}
      </CartItemList>

      <OrderTotalsWrapper>
        <TotalRow>
          <TotalLabel>Total de itens</TotalLabel>
          <TotalValue>R$ {formatBRL(cartItemsTotal)}</TotalValue>
        </TotalRow>

        <TotalRow>
          <TotalLabel>Entrega</TotalLabel>
          <TotalValue>R$ {formatBRL(DELIVERY_FEE)}</TotalValue>
        </TotalRow>

        <TotalRow>
          <TotalLabel $size="lg">Total</TotalLabel>
          <TotalValue $size="lg">R$ {formatBRL(orderTotal)}</TotalValue>
        </TotalRow>

        <ConfirmButton type="submit" form="checkout-form" onClick={onConfirmOrder}>
          Confirmar pedido
        </ConfirmButton>
      </OrderTotalsWrapper>
    </>
  )
}
