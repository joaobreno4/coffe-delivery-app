import type { CartItem } from '../../types/coffee'

/* ─── Action Types ──────────────────────────────────────────────────────── */

export const CartActionTypes = {
  ADD_COFFEE: 'ADD_COFFEE',
  REMOVE_CART_ITEM: 'REMOVE_CART_ITEM',
  CHANGE_CART_ITEM_QUANTITY: 'CHANGE_CART_ITEM_QUANTITY',
  CLEAN_CART: 'CLEAN_CART',
} as const

export type CartActionTypes =
  (typeof CartActionTypes)[keyof typeof CartActionTypes]

/* ─── Action Shapes ─────────────────────────────────────────────────────── */

export type CartAction =
  | {
      type: typeof CartActionTypes.ADD_COFFEE
      payload: { newItem: CartItem }
    }
  | {
      type: typeof CartActionTypes.REMOVE_CART_ITEM
      payload: { coffeeId: string }
    }
  | {
      type: typeof CartActionTypes.CHANGE_CART_ITEM_QUANTITY
      payload: { coffeeId: string; type: 'increase' | 'decrease' }
    }
  | { type: typeof CartActionTypes.CLEAN_CART }

/* ─── Action Creators ───────────────────────────────────────────────────── */

export function addCoffeeToCartAction(newItem: CartItem): CartAction {
  return {
    type: CartActionTypes.ADD_COFFEE,
    payload: { newItem },
  }
}

export function removeCartItemAction(coffeeId: string): CartAction {
  return {
    type: CartActionTypes.REMOVE_CART_ITEM,
    payload: { coffeeId },
  }
}

export function changeCartItemQuantityAction(
  coffeeId: string,
  type: 'increase' | 'decrease',
): CartAction {
  return {
    type: CartActionTypes.CHANGE_CART_ITEM_QUANTITY,
    payload: { coffeeId, type },
  }
}

export function cleanCartAction(): CartAction {
  return {
    type: CartActionTypes.CLEAN_CART,
  }
}
