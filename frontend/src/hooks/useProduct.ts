import { useEffect, useReducer } from 'react';
import type { Product, AsyncState } from '../types/product';
import { fetchProduct } from '../api/productApi';

type Action =
  | { type: 'FETCH_START' }
  | { type: 'FETCH_SUCCESS'; product: Product }
  | { type: 'FETCH_ERROR'; message: string };

function reducer(_state: AsyncState<Product>, action: Action): AsyncState<Product> {
  switch (action.type) {
    case 'FETCH_START':
      return { status: 'loading' };
    case 'FETCH_SUCCESS':
      return { status: 'success', data: action.product };
    case 'FETCH_ERROR':
      return { status: 'error', message: action.message };
  }
}

/**
 * Custom hook that fetches product details and exposes loading / error / data states.
 */
export function useProduct(productId: string): AsyncState<Product> & {
  refetch: () => void;
} {
  const [state, dispatch] = useReducer(reducer, { status: 'loading' });

  const load = () => {
    dispatch({ type: 'FETCH_START' });
    fetchProduct(productId)
      .then((product) => dispatch({ type: 'FETCH_SUCCESS', product }))
      .catch((err: Error) =>
        dispatch({ type: 'FETCH_ERROR', message: err.message }),
      );
  };

  useEffect(() => {
    load();
  }, [productId]);

  return { ...state, refetch: load };
}
