import { Minus, Plus } from 'lucide-react'
import { QuantityButton, QuantityInputContainer, QuantityValue } from './styles'

interface QuantityInputProps {
  quantity: number
  onIncrease: () => void
  onDecrease: () => void
}

export function QuantityInput({
  quantity,
  onIncrease,
  onDecrease,
}: QuantityInputProps) {
  return (
    <QuantityInputContainer>
      <QuantityButton
        type="button"
        onClick={onDecrease}
        aria-label="Diminuir quantidade"
      >
        <Minus size={14} />
      </QuantityButton>

      <QuantityValue aria-live="polite" aria-label={`Quantidade: ${quantity}`}>
        {quantity}
      </QuantityValue>

      <QuantityButton
        type="button"
        onClick={onIncrease}
        aria-label="Aumentar quantidade"
      >
        <Plus size={14} />
      </QuantityButton>
    </QuantityInputContainer>
  )
}
