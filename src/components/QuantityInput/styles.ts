import styled from 'styled-components'

export const QuantityInputContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.25rem;

  background-color: ${({ theme }) => theme.colors['base-button']};
  border-radius: 6px;
  padding: 0.5rem;
`

export const QuantityButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;

  background: transparent;
  border: none;
  cursor: pointer;
  padding: 0.125rem;
  border-radius: 4px;

  color: ${({ theme }) => theme.colors['brand-purple']};

  transition: color 0.2s;

  &:hover {
    color: ${({ theme }) => theme.colors['brand-purple-dark']};
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors['brand-purple']};
    outline-offset: 2px;
  }
`

export const QuantityValue = styled.span`
  min-width: 1.25rem;
  text-align: center;

  font-size: 1rem;
  font-weight: 400;
  line-height: 1.3;
  color: ${({ theme }) => theme.colors['base-title']};

  /* Evita salto de layout ao mudar de 1 para 2 dígitos */
  font-variant-numeric: tabular-nums;
`
