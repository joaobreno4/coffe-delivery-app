import styled from 'styled-components'

export const HeaderWrapper = styled.header`
  background-color: ${({ theme }) => theme.colors['base-background']};
  position: sticky;
  top: 0;
  z-index: 10;
  border-bottom: 1px solid ${({ theme }) => theme.colors['base-hover']};
`

export const HeaderContainer = styled.div`
  max-width: 74rem;
  margin: 0 auto;
  padding: 2rem 2rem;

  display: flex;
  align-items: center;
  justify-content: space-between;
`

export const HeaderActions = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
`

export const LocationButton = styled.div`
  display: flex;
  align-items: center;
  gap: 0.25rem;

  background-color: ${({ theme }) => theme.colors['brand-purple-light']};
  color: ${({ theme }) => theme.colors['brand-purple-dark']};

  padding: 0.5rem 0.75rem;
  border-radius: 6px;

  font-size: 0.875rem;
  font-weight: 400;
  line-height: 1.3;

  svg {
    flex-shrink: 0;
    color: ${({ theme }) => theme.colors['brand-purple']};
  }
`

export const CartButton = styled.button`
  position: relative;

  display: flex;
  align-items: center;
  justify-content: center;

  background-color: ${({ theme }) => theme.colors['brand-yellow-light']};
  color: ${({ theme }) => theme.colors['brand-yellow-dark']};

  padding: 0.5rem;
  border-radius: 6px;
  border: none;
  cursor: pointer;

  transition: filter 0.2s;

  &:hover {
    filter: brightness(0.95);
  }

  a {
    display: flex;
    align-items: center;
    justify-content: center;
    color: inherit;
    text-decoration: none;
  }
`

export const ThemeToggleButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;

  width: 2.375rem;
  height: 2.375rem;
  padding: 0.5rem;
  border-radius: 6px;
  border: none;
  cursor: pointer;

  background-color: transparent;
  color: ${({ theme }) => theme.colors['base-text']};

  transition: background-color 0.2s, color 0.2s;

  &:hover {
    background-color: ${({ theme }) => theme.colors['base-button']};
    color: ${({ theme }) => theme.colors['base-subtitle']};
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors['brand-purple']};
    outline-offset: 2px;
  }
`

export const CartCount = styled.span`
  position: absolute;
  top: -8px;
  right: -8px;

  display: flex;
  align-items: center;
  justify-content: center;

  width: 1.25rem;
  height: 1.25rem;
  border-radius: 50%;

  background-color: ${({ theme }) => theme.colors['brand-yellow-dark']};
  color: ${({ theme }) => theme.colors.white};

  font-size: 0.75rem;
  font-weight: 700;
  line-height: 1;
`
