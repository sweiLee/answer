import React from 'react';

interface QuantityControlProps {
  value: number;
  min: number;
  max: number;
  onChange: (value: number) => void;
}

const QuantityControl: React.FC<QuantityControlProps> = ({
  value,
  min,
  max,
  onChange,
}) => {
  const canDecrement = value > min;
  const canIncrement = value < max;

  return (
    <div className="quantity-control">
      <span className="quantity-control__label">Quantity:</span>
      <button
        type="button"
        className="quantity-control__btn"
        disabled={!canDecrement}
        aria-label="Decrease quantity"
        onClick={() => onChange(value - 1)}
      >
        −
      </button>
      <span className="quantity-control__value" aria-live="polite">
        {value}
      </span>
      <button
        type="button"
        className="quantity-control__btn"
        disabled={!canIncrement}
        aria-label="Increase quantity"
        onClick={() => onChange(value + 1)}
      >
        +
      </button>
    </div>
  );
};

export default QuantityControl;
