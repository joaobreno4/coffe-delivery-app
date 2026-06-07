import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useReducer,
  useState,
} from 'react'
import type { ReactNode } from 'react'

import type { CartItem } from '../types/coffee'
import type { OrderData } from '../types/order'
import { cartReducer } from '../reducers/cart/reducer'
import type { CartState } from '../reducers/cart/reducer'
import {
  addCoffeeToCartAction,
  changeCartItemQuantityAction,
  cleanCartAction,
  removeCartItemAction,
} from '../reducers/cart/actions'

/* ─── Constants ─────────────────────────────────────────────────────────── */

const STORAGE_KEY = '@coffee-delivery:cart-state-1.0.0'

/* ─── Context Type ──────────────────────────────────────────────────────── */

export interface CartContextType {
  cartItems: CartItem[]
  cartQuantity: number
  cartItemsTotal: number
  orderData: OrderData | null
  addCoffeeToCart: (coffee: CartItem) => void
  changeCartItemQuantity: (
    coffeeId: string,
    type: 'increase' | 'decrease',
  ) => void
  removeCartItem: (coffeeId: string) => void
  cleanCart: () => void
  setOrderData: (data: OrderData) => void
}

/* ─── Context ───────────────────────────────────────────────────────────── */

export const CartContext = createContext<CartContextType>(
  {} as CartContextType,
)

/* ─── localStorage initializer ──────────────────────────────────────────── */

function initializeCartState(): CartState {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      return JSON.parse(stored) as CartState
    }
  } catch {
    // Dado corrompido — ignora e começa com estado limpo
  }
  return { cartItems: [] }
}

/* ─── Provider ──────────────────────────────────────────────────────────── */

interface CartContextProviderProps {
  children: ReactNode
}

export function CartContextProvider({ children }: CartContextProviderProps) {
  const [cartState, dispatch] = useReducer(
    cartReducer,
    { cartItems: [] },
    initializeCartState,
  )

  /*
   * orderData é mantido em useState separado do reducer:
   * - Não persiste no localStorage (intencional — não sobrevive ao F5)
   * - cleanCart() zera apenas cartItems via reducer; orderData permanece
   *   intacto para a página /success ler antes do redirect guard agir
   */
  const [orderData, setOrderDataState] = useState<OrderData | null>(null)

  const { cartItems } = cartState

  /* Persiste o carrinho no localStorage sempre que mudar */
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cartState))
  }, [cartState])

  /* ── Valores computados ─────────────────────────────────────────────── */

  const cartQuantity = cartItems.reduce(
    (total, item) => total + item.quantity,
    0,
  )

  const cartItemsTotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  )

  /* ── Métodos ────────────────────────────────────────────────────────── */

  const addCoffeeToCart = useCallback((coffee: CartItem) => {
    dispatch(addCoffeeToCartAction(coffee))
  }, [])

  const changeCartItemQuantity = useCallback(
    (coffeeId: string, type: 'increase' | 'decrease') => {
      dispatch(changeCartItemQuantityAction(coffeeId, type))
    },
    [],
  )

  const removeCartItem = useCallback((coffeeId: string) => {
    dispatch(removeCartItemAction(coffeeId))
  }, [])

  const cleanCart = useCallback(() => {
    dispatch(cleanCartAction())
  }, [])

  const setOrderData = useCallback((data: OrderData) => {
    setOrderDataState(data)
  }, [])

  return (
    <CartContext.Provider
      value={{
        cartItems,
        cartQuantity,
        cartItemsTotal,
        orderData,
        addCoffeeToCart,
        changeCartItemQuantity,
        removeCartItem,
        cleanCart,
        setOrderData,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

/* ─── Custom Hook ───────────────────────────────────────────────────────── */

export function useCart(): CartContextType {
  const context = useContext(CartContext)
  return context
}
