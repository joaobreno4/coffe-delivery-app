import { MapPin, Moon, ShoppingCart, Sun } from 'lucide-react'
import { NavLink } from 'react-router-dom'

import logoSvg from '../../assets/logo.svg'
import { useCart } from '../../contexts/CartContext'
import { useThemeMode } from '../../contexts/ThemeModeContext'

import {
  CartButton,
  CartCount,
  HeaderActions,
  HeaderContainer,
  HeaderWrapper,
  LocationButton,
  ThemeToggleButton,
} from './styles'

export function Header() {
  const { cartQuantity } = useCart()
  const { theme, toggleTheme } = useThemeMode()

  return (
    <HeaderWrapper>
      <HeaderContainer>
        <NavLink to="/" aria-label="Ir para a página inicial">
          <img src={logoSvg} alt="Coffee Delivery" height={40} />
        </NavLink>

        <HeaderActions>
          <LocationButton>
            <MapPin size={22} />
            Rio de Janeiro, RJ
          </LocationButton>

          <ThemeToggleButton
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === 'dark'
                ? 'Alternar para modo claro'
                : 'Alternar para modo escuro'
            }
          >
            {theme === 'dark' ? <Sun size={22} /> : <Moon size={22} />}
          </ThemeToggleButton>

          <CartButton type="button" aria-label="Ver carrinho de compras">
            <NavLink to="/checkout">
              <ShoppingCart size={22} />
            </NavLink>
            {cartQuantity > 0 && <CartCount>{cartQuantity}</CartCount>}
          </CartButton>
        </HeaderActions>
      </HeaderContainer>
    </HeaderWrapper>
  )
}
