import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Clock, DollarSign, MapPin } from 'lucide-react'

import { useCart } from '../../contexts/CartContext'
import deliverySvg from '../../assets/delivery.svg'

import {
  DeliveryImageWrapper,
  IconWrapper,
  InfoRow,
  OrderInfoBox,
  OrderInfoBoxWrapper,
  SuccessContainer,
  SuccessContent,
  SuccessHeader,
  SuccessSubtitle,
  SuccessTitle,
} from './styles'

/* ─── Payment label map ─────────────────────────────────────────────────── */

const paymentLabels = {
  credit: 'Cartão de Crédito',
  debit: 'Cartão de Débito',
  cash: 'Dinheiro',
} as const

type PaymentKey = keyof typeof paymentLabels

function getPaymentLabel(method: string): string {
  if (method in paymentLabels) {
    return paymentLabels[method as PaymentKey]
  }
  return method
}

/* ─── Component ─────────────────────────────────────────────────────────── */

export function Success() {
  const navigate = useNavigate()
  const { orderData } = useCart()

  /*
   * Redirect guard: se o usuário acessar /success diretamente sem ter
   * finalizado um pedido, orderData será null e ele é redirecionado para /.
   */
  useEffect(() => {
    if (!orderData) {
      navigate('/', { replace: true })
    }
  }, [orderData, navigate])

  /* Enquanto o efeito redireciona, não renderiza nada */
  if (!orderData) return null

  const addressLine = orderData.complemento
    ? `${orderData.rua}, ${orderData.numero} ${orderData.complemento}`
    : `${orderData.rua}, ${orderData.numero}`

  return (
    <SuccessContainer>
      <SuccessHeader>
        <SuccessTitle>Uhu! Pedido confirmado</SuccessTitle>
        <SuccessSubtitle>
          Agora é só aguardar que logo o café chegará até você
        </SuccessSubtitle>
      </SuccessHeader>

      <SuccessContent>
        {/* ── Caixa de informações com borda gradiente ─────────────── */}
        <OrderInfoBoxWrapper>
          <OrderInfoBox>
            {/* Endereço */}
            <InfoRow>
              <IconWrapper $bgColor="#8047F8" aria-hidden="true">
                <MapPin size={16} />
              </IconWrapper>
              <p>
                Entrega em{' '}
                <strong>
                  {addressLine}
                </strong>
                <br />
                {orderData.bairro}, {orderData.cidade} - {orderData.uf}
              </p>
            </InfoRow>

            {/* Previsão */}
            <InfoRow>
              <IconWrapper $bgColor="#DBAC2C" aria-hidden="true">
                <Clock size={16} />
              </IconWrapper>
              <p>
                Previsão de entrega
                <br />
                <strong>20 min - 30 min</strong>
              </p>
            </InfoRow>

            {/* Pagamento */}
            <InfoRow>
              <IconWrapper $bgColor="#C47F17" aria-hidden="true">
                <DollarSign size={16} />
              </IconWrapper>
              <p>
                Pagamento na entrega
                <br />
                <strong>{getPaymentLabel(orderData.paymentMethod)}</strong>
              </p>
            </InfoRow>
          </OrderInfoBox>
        </OrderInfoBoxWrapper>

        {/* ── Ilustração de entrega ─────────────────────────────────── */}
        <DeliveryImageWrapper>
          <img
            src={deliverySvg}
            alt="Entregador de moto a caminho com seu pedido"
          />
        </DeliveryImageWrapper>
      </SuccessContent>
    </SuccessContainer>
  )
}
