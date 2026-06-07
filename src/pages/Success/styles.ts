import styled from 'styled-components'

/* ─── Page ──────────────────────────────────────────────────────────────── */

export const SuccessContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2.5rem;
  padding: 5rem 0 5rem;
`

/* ─── Header ────────────────────────────────────────────────────────────── */

export const SuccessHeader = styled.header`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
`

export const SuccessTitle = styled.h1`
  font-family: 'Baloo 2', cursive;
  font-size: 2rem;
  font-weight: 800;
  line-height: 1.3;
  color: ${({ theme }) => theme.colors['brand-yellow-dark']};
`

export const SuccessSubtitle = styled.p`
  font-size: 1.25rem;
  font-weight: 400;
  line-height: 1.3;
  color: ${({ theme }) => theme.colors['base-subtitle']};
`

/* ─── Content (2 colunas) ───────────────────────────────────────────────── */

export const SuccessContent = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6.375rem;

  @media (max-width: 900px) {
    flex-direction: column;
    gap: 3rem;
  }
`

/* ─── Order Info Box com borda gradiente ────────────────────────────────── */

export const OrderInfoBoxWrapper = styled.div`
  /*
   * Técnica de borda gradiente:
   * O wrapper tem o gradiente como background e padding de 1px.
   * O conteúdo interno tem background sólido e border-radius ligeiramente
   * menor, criando o efeito de borda colorida.
   */
  position: relative;
  padding: 1px;
  border-radius: 6px 36px;

  background: linear-gradient(
    102.89deg,
    ${({ theme }) => theme.colors['brand-yellow']} 0%,
    ${({ theme }) => theme.colors['brand-purple']} 100%
  );
`

export const OrderInfoBox = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2rem;

  padding: 2.5rem;
  border-radius: 5px 35px;
  background-color: ${({ theme }) => theme.colors['base-background']};
`

/* ─── Info Row ──────────────────────────────────────────────────────────── */

export const InfoRow = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;

  font-size: 1rem;
  font-weight: 400;
  line-height: 1.3;
  color: ${({ theme }) => theme.colors['base-text']};

  strong {
    font-weight: 700;
  }
`

interface IconWrapperProps {
  $bgColor: string
}

export const IconWrapper = styled.span<IconWrapperProps>`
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

/* ─── Delivery Image ────────────────────────────────────────────────────── */

export const DeliveryImageWrapper = styled.div`
  flex-shrink: 0;

  img {
    width: 30.75rem;
    max-width: 100%;
    height: auto;
  }

  @media (max-width: 900px) {
    width: 100%;

    img {
      width: 100%;
    }
  }
`
