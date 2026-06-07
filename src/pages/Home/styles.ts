import styled from 'styled-components'

/* ─── Hero ─────────────────────────────────────────────────────────────── */

export const HeroSection = styled.section`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 3.5rem;

  padding: 5.75rem 0;
`

export const HeroContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4rem;
  flex: 1;
`

export const HeroHeading = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`

export const HeroTitle = styled.h1`
  font-family: 'Baloo 2', cursive;
  font-size: clamp(2rem, 4vw, 3rem);
  font-weight: 800;
  line-height: 1.25;
  color: ${({ theme }) => theme.colors['base-title']};
`

export const HeroSubtitle = styled.p`
  font-size: 1.25rem;
  font-weight: 400;
  line-height: 1.3;
  color: ${({ theme }) => theme.colors['base-subtitle']};
`

export const BenefitGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.25rem 2.5rem;
`

export const BenefitItem = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;

  font-size: 1rem;
  font-weight: 400;
  line-height: 1.3;
  color: ${({ theme }) => theme.colors['base-text']};
`

interface BenefitIconProps {
  $bgColor: string
}

export const BenefitIcon = styled.span<BenefitIconProps>`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  width: 2rem;
  height: 2rem;
  border-radius: 50%;

  background-color: ${({ $bgColor }) => $bgColor};
  color: ${({ theme }) => theme.colors.white};
`

export const HeroImageWrapper = styled.div`
  flex-shrink: 1;
  min-width: 0;

  img {
    width: 29.75rem;
    max-width: 100%;
    height: auto;
    display: block;
  }
`

/* ─── Catálogo ──────────────────────────────────────────────────────────── */

export const CatalogSection = styled.section`
  padding-bottom: 5rem;
`

export const CatalogTitle = styled.h2`
  font-family: 'Baloo 2', cursive;
  font-size: 2rem;
  font-weight: 800;
  line-height: 1.3;
  color: ${({ theme }) => theme.colors['base-subtitle']};
  margin-bottom: 3.375rem;
`

export const CoffeeGrid = styled.div`
  display: grid;
  /*
   * auto-fill + minmax: o browser calcula quantas colunas cabem sem
   * transbordar. Com min de 256px, 4 cards cabem em ~1184px+ e descem
   * automaticamente para 3, 2 ou 1 coluna conforme o espaço diminui.
   * Elimina a necessidade de breakpoints manuais e a barra de rolagem horizontal.
   */
  grid-template-columns: repeat(auto-fill, minmax(256px, 1fr));
  justify-items: center;
  gap: 2.5rem 2rem;
`
