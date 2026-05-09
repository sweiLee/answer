import React from 'react';
import type { CartAddState } from '../hooks/useCart';

interface AddToCartButtonProps {
  addState: CartAddState;
  disabled: boolean;
  onAddToCart: () => void;
  onDismissFeedback: () => void;
}

/**
 * Renders the Add to Cart button and inline feedback messages
 * for loading, success, and error states.
 */
const AddToCartButton: React.FC<AddToCartButtonProps> = ({
  addState,
  disabled,
  onAddToCart,
  onDismissFeedback,
}) => {
  const isProcessing = addState.status === 'loading';

  return (
    <div className="add-to-cart">
      <button
        type="button"
        className="add-to-cart__btn"
        disabled={disabled || isProcessing}
        onClick={onAddToCart}
      >
        {isProcessing ? 'Adding...' : 'Add to Cart'}
      </button>

      {addState.status === 'success' && (
        <div className="add-to-cart__feedback add-to-cart__feedback--success">
          <span>{addState.message}</span>
          <button
            type="button"
            className="add-to-cart__dismiss"
            onClick={onDismissFeedback}
            aria-label="Dismiss"
          >
            ×
          </button>
        </div>
      )}

      {addState.status === 'error' && (
        <div className="add-to-cart__feedback add-to-cart__feedback--error">
          <span>{addState.message}</span>
          <button
            type="button"
            className="add-to-cart__dismiss"
            onClick={onDismissFeedback}
            aria-label="Dismiss"
          >
            ×
          </button>
        </div>
      )}
    </div>
  );
};

export default AddToCartButton;
