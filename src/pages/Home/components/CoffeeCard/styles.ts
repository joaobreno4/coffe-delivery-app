import styled from 'styled-components'

export const CoffeeCardContainer = styled.article`
  display: flex;
  flex-direction: column;
  align-items: center;

  width: 16rem;
  background-color: ${({ theme }) => theme.colors['base-card']};
  border-radius: 6px 36px 6px 36px;

  /*
   * padding-top absorve o deslocamento da margem negativa da imagem,
   * garantindo que ela flutue para fora do card sem ser cortada.
   * overflow permanece visible (padrão) — não definir overflow: hidden aqui.
   */
  padding: 1.25rem 1.25rem 1.25rem;

  text-align: center;
`

export const CoffeeImage = styled.img`
  width: 7.5rem;
  height: 7.5rem;
  object-fit: contain;
  max-width: 100%;

  /*
   * Desloca a imagem para cima em relação ao padding-top do container,
   * criando o efeito de "flutuar" acima da borda do card.
   */
  margin-top: -2.5rem;
`

export const TagList = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 0.25rem;
  margin-top: 0.75rem;
`

export const Tag = styled.span`
  display: inline-block;
  padding: 0.25rem 0.5rem;
  border-radius: 100px;

  background-color: ${({ theme }) => theme.colors['brand-yellow-light']};
  color: ${({ theme }) => theme.colors['brand-yellow-dark']};

  font-size: 0.625rem;
  font-weight: 700;
  line-height: 1.3;
  text-transform: uppercase;
`

export const CoffeeName = styled.h3`
  margin-top: 1rem;

  font-family: 'Baloo 2', cursive;
  font-size: 1.25rem;
  font-weight: 700;
  line-height: 1.3;
  color: ${({ theme }) => theme.colors['base-subtitle']};
`

export const CoffeeDescription = styled.p`
  margin-top: 0.5rem;

  font-size: 0.875rem;
  font-weight: 400;
  line-height: 1.3;
  color: ${({ theme }) => theme.colors['base-label']};
`

export const CardFooter = styled.footer`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  margin-top: 2rem;
`

export const CoffeePrice = styled.div`
  display: flex;
  align-items: baseline;
  gap: 0.25rem;

  > span:first-child {
    font-size: 0.875rem;
    font-weight: 400;
    color: ${({ theme }) => theme.colors['base-text']};
  }

  > strong {
    font-family: 'Baloo 2', cursive;
    font-size: 1.5rem;
    font-weight: 800;
    color: ${({ theme }) => theme.colors['base-text']};
  }
`

export const CardActions = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`

export const AddToCartButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;

  width: 2.375rem;
  height: 2.375rem;
  border-radius: 6px;
  border: none;
  cursor: pointer;

  background-color: ${({ theme }) => theme.colors['brand-purple-dark']};
  color: ${({ theme }) => theme.colors.white};

  transition: background-color 0.2s;

  &:hover {
    background-color: ${({ theme }) => theme.colors['brand-purple']};
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors['brand-purple']};
    outline-offset: 2px;
  }
`
