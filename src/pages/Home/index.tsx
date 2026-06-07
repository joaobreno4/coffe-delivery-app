import { Coffee, Package, ShoppingCart, Timer } from 'lucide-react'

import { coffees } from '../../data/coffees'
import { CoffeeCard } from './components/CoffeeCard'

import {
  BenefitGrid,
  BenefitIcon,
  BenefitItem,
  CatalogSection,
  CatalogTitle,
  CoffeeGrid,
  HeroContent,
  HeroHeading,
  HeroImageWrapper,
  HeroSection,
  HeroSubtitle,
  HeroTitle,
} from './styles'

export function Home() {
  return (
    <main>
      {/* ── Hero Banner ─────────────────────────────────────────────── */}
      <HeroSection>
        <HeroContent>
          <HeroHeading>
            <HeroTitle>
              Encontre o café perfeito para qualquer hora do dia
            </HeroTitle>
            <HeroSubtitle>
              Com o Coffee Delivery você recebe seu café onde estiver, a
              qualquer hora
            </HeroSubtitle>
          </HeroHeading>

          <BenefitGrid>
            <BenefitItem>
              <BenefitIcon $bgColor="#C47F17" aria-hidden="true">
                <ShoppingCart size={16} />
              </BenefitIcon>
              Compra simples e segura
            </BenefitItem>

            <BenefitItem>
              <BenefitIcon $bgColor="#574F4D" aria-hidden="true">
                <Package size={16} />
              </BenefitIcon>
              Embalagem mantém o café intacto
            </BenefitItem>

            <BenefitItem>
              <BenefitIcon $bgColor="#DBAC2C" aria-hidden="true">
                <Timer size={16} />
              </BenefitIcon>
              Entrega rápida e rastreada
            </BenefitItem>

            <BenefitItem>
              <BenefitIcon $bgColor="#8047F8" aria-hidden="true">
                <Coffee size={16} />
              </BenefitIcon>
              O café chega fresquinho até você
            </BenefitItem>
          </BenefitGrid>
        </HeroContent>

        <HeroImageWrapper aria-hidden="true">
          <img
            src="/coffees/tradicional.svg"
            alt="Xícara de café do Coffee Delivery"
            width={476}
            height={360}
          />
        </HeroImageWrapper>
      </HeroSection>

      {/* ── Catálogo ─────────────────────────────────────────────────── */}
      <CatalogSection>
        <CatalogTitle>Nossos cafés</CatalogTitle>

        <CoffeeGrid>
          {coffees.map((coffee) => (
            <CoffeeCard key={coffee.id} coffee={coffee} />
          ))}
        </CoffeeGrid>
      </CatalogSection>
    </main>
  )
}
