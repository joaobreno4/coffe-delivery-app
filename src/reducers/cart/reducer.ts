import type { CartItem } from '../../types/coffee'
import { CartActionTypes } from './actions'
import type { CartAction } from './actions'

/* ─── State ─────────────────────────────────────────────────────────────── */

export interface CartState {
  cartItems: CartItem[]
}

/* ─── Reducer ───────────────────────────────────────────────────────────── */

export function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case CartActionTypes.ADD_COFFEE: {
      const { newItem } = action.payload
      const existingItem = state.cartItems.find(
        (item) => item.id === newItem.id,
      )

      if (existingItem) {
        return {
          ...state,
          cartItems: state.cartItems.map((item) =>
            item.id === newItem.id
              ? { ...item, quantity: item.quantity + newItem.quantity }
              : item,
          ),
        }
      }

      return {
        ...state,
        cartItems: [...state.cartItems, newItem],
      }
    }

    case CartActionTypes.CHANGE_CART_ITEM_QUANTITY: {
      const { coffeeId, type } = action.payload

      return {
        ...state,
        cartItems: state.cartItems.map((item) => {
          if (item.id !== coffeeId) return item

          const nextQuantity =
            type === 'increase' ? item.quantity + 1 : item.quantity - 1

          return {
            ...item,
            quantity: Math.max(1, nextQuantity),
          }
        }),
      }
    }

    case CartActionTypes.REMOVE_CART_ITEM: {
      return {
        ...state,
        cartItems: state.cartItems.filter(
          (item) => item.id !== action.payload.coffeeId,
        ),
      }
    }

    case CartActionTypes.CLEAN_CART: {
      return {
        ...state,
        cartItems: [],
      }
    }

    default:
      return state
  }
}
