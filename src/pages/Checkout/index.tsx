import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { CreditCard, Landmark, MapPin, Wallet } from 'lucide-react'

import { Input } from '../../components/Input'
import { SelectedCoffees } from './components/SelectedCoffees'
import { useCart } from '../../contexts/CartContext'

import {
  AddressGrid,
  CardHeader,
  CardHeaderSubtitle,
  CardHeaderText,
  CardHeaderTitle,
  CheckoutContainer,
  ColumnTitle,
  FormCard,
  FormColumn,
  PaymentErrorMessage,
  PaymentMethodButton,
  PaymentMethodGroup,
  SummaryCard,
  SummaryColumn,
} from './styles'

/* ─── Zod Schema ────────────────────────────────────────────────────────── */

const checkoutSchema = z.object({
  cep: z
    .string()
    .length(8, 'CEP deve ter 8 dígitos')
    .regex(/^\d{8}$/, 'CEP deve conter apenas números'),
  rua: z.string().min(1, 'Informe a rua'),
  numero: z.string().min(1, 'Informe o número'),
  complemento: z.string().optional(),
  bairro: z.string().min(1, 'Informe o bairro'),
  cidade: z.string().min(1, 'Informe a cidade'),
  uf: z
    .string()
    .length(2, 'UF deve ter 2 caracteres')
    .toUpperCase(),
  paymentMethod: z.string().min(1, 'Selecione um método de pagamento'),
})

type CheckoutFormData = z.infer<typeof checkoutSchema>

/* ─── Payment options ───────────────────────────────────────────────────── */

const paymentOptions = [
  { value: 'credit', label: 'Cartão de Crédito', icon: CreditCard },
  { value: 'debit', label: 'Cartão de Débito', icon: Landmark },
  { value: 'cash', label: 'Dinheiro', icon: Wallet },
] as const

type PaymentValue = (typeof paymentOptions)[number]['value']

/* ─── Component ─────────────────────────────────────────────────────────── */

export function Checkout() {
  const navigate = useNavigate()
  const { setOrderData, cleanCart } = useCart()
  const [selectedPayment, setSelectedPayment] = useState<PaymentValue | ''>('')

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      cep: '',
      rua: '',
      numero: '',
      complemento: '',
      bairro: '',
      cidade: '',
      uf: '',
      paymentMethod: '',
    },
  })

  function handleSelectPayment(value: PaymentValue) {
    setSelectedPayment(value)
    setValue('paymentMethod', value, { shouldValidate: true })
  }

  function handleConfirmOrder(data: CheckoutFormData) {
    setOrderData({
      rua: data.rua,
      numero: data.numero,
      complemento: data.complemento,
      bairro: data.bairro,
      cidade: data.cidade,
      uf: data.uf,
      paymentMethod: data.paymentMethod,
    })
    cleanCart()
    navigate('/success')
  }

  return (
    <CheckoutContainer>
      {/* ── Coluna Esquerda: Formulário ──────────────────────────────── */}
      <FormColumn>
        <ColumnTitle>Complete seu pedido</ColumnTitle>

        {/* Endereço */}
        <FormCard
          as="form"
          id="checkout-form"
          onSubmit={handleSubmit(handleConfirmOrder)}
        >
          <CardHeader>
            <MapPin size={22} color="#C47F17" />
            <CardHeaderText>
              <CardHeaderTitle>Endereço de Entrega</CardHeaderTitle>
              <CardHeaderSubtitle>
                Informe o endereço onde deseja receber seu pedido
              </CardHeaderSubtitle>
            </CardHeaderText>
          </CardHeader>

          <AddressGrid>
            <div className="field-cep">
              <Input
                placeholder="CEP"
                maxLength={8}
                error={errors.cep?.message}
                {...register('cep')}
              />
            </div>

            <div className="field-rua">
              <Input
                placeholder="Rua"
                error={errors.rua?.message}
                {...register('rua')}
              />
            </div>

            <div className="field-numero">
              <Input
                placeholder="Número"
                error={errors.numero?.message}
                {...register('numero')}
              />
            </div>

            <div className="field-complemento">
              <Input
                placeholder="Complemento (opcional)"
                error={errors.complemento?.message}
                {...register('complemento')}
              />
            </div>

            <div className="field-bairro">
              <Input
                placeholder="Bairro"
                error={errors.bairro?.message}
                {...register('bairro')}
              />
            </div>

            <div className="field-cidade">
              <Input
                placeholder="Cidade"
                error={errors.cidade?.message}
                {...register('cidade')}
              />
            </div>

            <div className="field-uf">
              <Input
                placeholder="UF"
                maxLength={2}
                error={errors.uf?.message}
                {...register('uf')}
              />
            </div>
          </AddressGrid>
        </FormCard>

        {/* Pagamento */}
        <FormCard>
          <CardHeader>
            <Wallet size={22} color="#8047F8" />
            <CardHeaderText>
              <CardHeaderTitle>Pagamento</CardHeaderTitle>
              <CardHeaderSubtitle>
                O pagamento é feito na entrega. Escolha a forma que deseja pagar
              </CardHeaderSubtitle>
            </CardHeaderText>
          </CardHeader>

          <div>
            <PaymentMethodGroup role="group" aria-label="Método de pagamento">
              {paymentOptions.map(({ value, label, icon: Icon }) => (
                <PaymentMethodButton
                  key={value}
                  type="button"
                  $selected={selectedPayment === value}
                  onClick={() => handleSelectPayment(value)}
                  aria-pressed={selectedPayment === value}
                >
                  <Icon size={16} />
                  {label}
                </PaymentMethodButton>
              ))}
            </PaymentMethodGroup>

            {errors.paymentMethod && (
              <PaymentErrorMessage role="alert">
                {errors.paymentMethod.message}
              </PaymentErrorMessage>
            )}
          </div>
        </FormCard>
      </FormColumn>

      {/* ── Coluna Direita: Resumo ───────────────────────────────────── */}
      <SummaryColumn>
        <ColumnTitle>Cafés selecionados</ColumnTitle>

        <SummaryCard>
          <SelectedCoffees onConfirmOrder={() => {}} />
        </SummaryCard>
      </SummaryColumn>
    </CheckoutContainer>
  )
}
