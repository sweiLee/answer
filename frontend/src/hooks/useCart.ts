import { useState, useCallback } from 'react';
import type { AddToCartPayload } from '../types/product';
import { addToCart } from '../api/cartApi';

export type CartAddState =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; message: string }
  | { status: 'error'; message: string };

/**
 * Custom hook that wraps the Add-to-Cart API call with state management.
 */
export function useCart() {
  const [cartCount, setCartCount] = useState(0);
  const [addState, setAddState] = useState<CartAddState>({ status: 'idle' });

  const addItem = useCallback(async (payload: AddToCartPayload) => {
    setAddState({ status: 'loading' });
    try {
      const res = await addToCart(payload);
      setCartCount(res.cartCount);
      setAddState({ status: 'success', message: res.message ?? 'Added to cart!' });
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Failed to add to cart.';
      setAddState({ status: 'error', message });
    }
  }, []);

  const resetAddState = useCallback(() => {
    setAddState({ status: 'idle' });
  }, []);

  return { cartCount, addState, addItem, resetAddState };
}
