import styled from 'styled-components'

/* ─── Item Row ──────────────────────────────────────────────────────────── */

export const CartItemList = styled.ul`
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0;
`

export const CartItemRow = styled.li`
  display: flex;
  align-items: start;
  gap: 1.25rem;
  padding: 1.5rem 0;

  & + & {
    border-top: 1px solid ${({ theme }) => theme.colors['base-button']};
  }
`

export const ItemImage = styled.img`
  width: 4rem;
  height: 4rem;
  object-fit: contain;
  flex-shrink: 0;
`

export const ItemDetails = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`

export const ItemName = styled.p`
  font-size: 1rem;
  font-weight: 400;
  line-height: 1.3;
  color: ${({ theme }) => theme.colors['base-subtitle']};
`

export const ItemActions = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`

export const RemoveButton = styled.button`
  display: flex;
  align-items: center;
  gap: 0.25rem;

  padding: 0.5rem 0.5rem;
  border-radius: 6px;
  border: none;
  cursor: pointer;

  background-color: ${({ theme }) => theme.colors['base-button']};
  color: ${({ theme }) => theme.colors['base-text']};

  font-size: 0.75rem;
  font-weight: 400;
  line-height: 1.3;
  text-transform: uppercase;

  transition: background-color 0.2s, color 0.2s;

  svg {
    color: ${({ theme }) => theme.colors['brand-purple']};
  }

  &:hover {
    background-color: ${({ theme }) => theme.colors['base-hover']};
    color: ${({ theme }) => theme.colors['base-subtitle']};

    svg {
      color: ${({ theme }) => theme.colors['brand-purple-dark']};
    }
  }
`

export const ItemPrice = styled.strong`
  font-size: 1rem;
  font-weight: 700;
  line-height: 1.3;
  color: ${({ theme }) => theme.colors['base-text']};
  white-space: nowrap;
  margin-left: auto;
`

/* ─── Order Totals ──────────────────────────────────────────────────────── */

export const OrderTotalsWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  padding-top: 1.5rem;
  border-top: 1px solid ${({ theme }) => theme.colors['base-button']};
`

export const TotalRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`

export const TotalLabel = styled.span<{ $size?: 'sm' | 'lg' }>`
  font-size: ${({ $size }) => ($size === 'lg' ? '1.25rem' : '1rem')};
  font-weight: ${({ $size }) => ($size === 'lg' ? '700' : '400')};
  line-height: 1.3;
  color: ${({ theme, $size }) =>
    $size === 'lg' ? theme.colors['base-subtitle'] : theme.colors['base-text']};
`

export const TotalValue = styled.span<{ $size?: 'sm' | 'lg' }>`
  font-size: ${({ $size }) => ($size === 'lg' ? '1.25rem' : '1rem')};
  font-weight: ${({ $size }) => ($size === 'lg' ? '700' : '400')};
  line-height: 1.3;
  color: ${({ theme, $size }) =>
    $size === 'lg' ? theme.colors['base-subtitle'] : theme.colors['base-text']};
`

export const ConfirmButton = styled.button`
  width: 100%;
  padding: 0.75rem 0.5rem;
  border-radius: 6px;
  border: none;
  cursor: pointer;
  margin-top: 0.75rem;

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
`
