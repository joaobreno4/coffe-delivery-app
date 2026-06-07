import styled, { css } from 'styled-components'

/* ─── Page Layout ───────────────────────────────────────────────────────── */

export const CheckoutContainer = styled.div`
  display: grid;
  grid-template-columns: 1fr 28rem;
  gap: 2rem;
  align-items: start;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`

export const FormColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
`

export const SummaryColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
`

/* ─── Section Titles ────────────────────────────────────────────────────── */

export const ColumnTitle = styled.h2`
  font-family: 'Baloo 2', cursive;
  font-size: 1.125rem;
  font-weight: 700;
  line-height: 1.3;
  color: ${({ theme }) => theme.colors['base-subtitle']};
  margin-bottom: 0.25rem;
`

/* ─── Cards ─────────────────────────────────────────────────────────────── */

export const FormCard = styled.div`
  background-color: ${({ theme }) => theme.colors['base-card']};
  border-radius: 6px;
  padding: 2.5rem;

  display: flex;
  flex-direction: column;
  gap: 2rem;
`

export const SummaryCard = styled.div`
  background-color: ${({ theme }) => theme.colors['base-card']};
  border-radius: 6px 44px 6px 44px;
  padding: 2.5rem;
`

/* ─── Card Header (ícone + título + subtítulo) ──────────────────────────── */

export const CardHeader = styled.div`
  display: flex;
  gap: 0.5rem;
`

export const CardHeaderText = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.125rem;
`

export const CardHeaderTitle = styled.p`
  font-size: 1rem;
  font-weight: 400;
  line-height: 1.3;
  color: ${({ theme }) => theme.colors['base-subtitle']};
`

export const CardHeaderSubtitle = styled.p`
  font-size: 0.875rem;
  font-weight: 400;
  line-height: 1.3;
  color: ${({ theme }) => theme.colors['base-text']};
`

/* ─── Address Form Grid ─────────────────────────────────────────────────── */

export const AddressGrid = styled.div`
  display: grid;
  grid-template-columns: 12.5rem 1fr 3.75rem;
  gap: 1rem 0.75rem;

  /* CEP — apenas primeira coluna */
  .field-cep {
    grid-column: 1;
  }

  /* Rua — largura total */
  .field-rua {
    grid-column: 1 / -1;
  }

  /* Número — primeira coluna */
  .field-numero {
    grid-column: 1;
  }

  /* Complemento — segunda e terceira colunas */
  .field-complemento {
    grid-column: 2 / -1;
  }

  /* Bairro — primeira coluna */
  .field-bairro {
    grid-column: 1;
  }

  /* Cidade — segunda coluna */
  .field-cidade {
    grid-column: 2;
  }

  /* UF — terceira coluna */
  .field-uf {
    grid-column: 3;
  }

  @media (max-width: 600px) {
    grid-template-columns: 1fr 1fr;

    .field-cep,
    .field-rua,
    .field-numero,
    .field-complemento,
    .field-bairro,
    .field-cidade,
    .field-uf {
      grid-column: 1 / -1;
    }
  }
`

/* ─── Payment Methods ───────────────────────────────────────────────────── */

export const PaymentMethodGroup = styled.div`
  display: flex;
  gap: 0.75rem;

  @media (max-width: 600px) {
    flex-direction: column;
  }
`

interface PaymentMethodButtonProps {
  $selected: boolean
}

export const PaymentMethodButton = styled.button<PaymentMethodButtonProps>`
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;

  padding: 1rem;
  border-radius: 6px;
  border: 1px solid transparent;
  cursor: pointer;

  background-color: ${({ theme }) => theme.colors['base-button']};
  color: ${({ theme }) => theme.colors['base-text']};

  font-size: 0.75rem;
  font-weight: 400;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  line-height: 1.6;

  transition: background-color 0.2s, border-color 0.2s, color 0.2s;

  svg {
    color: ${({ theme }) => theme.colors['brand-purple']};
    flex-shrink: 0;
  }

  &:hover {
    background-color: ${({ theme }) => theme.colors['base-hover']};
  }

  ${({ $selected, theme }) =>
    $selected &&
    css`
      background-color: ${theme.colors['brand-purple-light']};
      border-color: ${theme.colors['brand-purple']};
      color: ${theme.colors['base-subtitle']};
    `}
`

export const PaymentErrorMessage = styled.span`
  font-size: 0.75rem;
  color: #e53e3e;
  margin-top: 0.25rem;
`

/* ─── Confirm Button ────────────────────────────────────────────────────── */

export const ConfirmOrderButton = styled.button`
  width: 100%;
  padding: 0.75rem 0.5rem;
  border-radius: 6px;
  border: none;
  cursor: pointer;
  margin-top: 1.5rem;

  background-color: ${({ theme }) => theme.colors['brand-yellow']};
  color: ${({ theme }) => theme.colors.white};

  font-size: 0.875rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  line-height: 1.6;

  transition: background-color 0.2s;

  &:hover {
    background-color: ${({ theme }) => theme.colors['brand-yellow-dark']};
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors['brand-yellow-dark']};
    outline-offset: 2px;
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`
