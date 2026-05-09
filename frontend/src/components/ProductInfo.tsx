import React, { useState, useMemo, useCallback } from 'react';
import type { Product, Sku } from '../types/product';
import type { CartAddState } from '../hooks/useCart';
import VariantSelector from './VariantSelector';
import QuantityControl from './QuantityControl';
import AddToCartButton from './AddToCartButton';

interface ProductInfoProps {
  product: Product;
  addState: CartAddState;
  onAddToCart: (skuId: string, quantity: number) => void;
  onDismissFeedback: () => void;
}

/**
 * Finds the SKU that matches the currently selected variant attributes.
 */
function findMatchingSku(
  skus: Sku[],
  selections: Record<string, string>,
): Sku | undefined {
  return skus.find((sku) =>
    Object.entries(selections).every(
      ([dim, val]) => sku.attributes[dim] === val,
    ),
  );
}

/**
 * Determines which variant options should be disabled because all SKUs
 * matching that option (together with all other current selections) are
 * out of stock or don't exist.
 */
function computeDisabledOptions(
  product: Product,
  selections: Record<string, string>,
  currentDimension: string,
): Set<string> {
  const disabled = new Set<string>();
  for (const option of product.variantOptions[currentDimension]) {
    // Hypothetical selection with this option for the current dimension
    const hypothetical = { ...selections, [currentDimension]: option };
    const matchingSku = findMatchingSku(product.skus, hypothetical);
    if (!matchingSku || matchingSku.stock === 0) {
      disabled.add(option);
    }
  }
  return disabled;
}

const ProductInfo: React.FC<ProductInfoProps> = ({
  product,
  addState,
  onAddToCart,
  onDismissFeedback,
}) => {
  // Initialise selections with the first option of each dimension
  const [selections, setSelections] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    for (const dim of product.variantDimensions) {
      initial[dim] = product.variantOptions[dim][0];
    }
    return initial;
  });

  const [quantity, setQuantity] = useState(1);

  // Derive the currently selected SKU
  const selectedSku = useMemo(
    () => findMatchingSku(product.skus, selections),
    [product.skus, selections],
  );

  const isOutOfStock = !selectedSku || selectedSku.stock === 0;
  const isAddDisabled = isOutOfStock || addState.status === 'loading';

  // Reset quantity to 1 whenever the selected SKU changes
  const handleVariantChange = useCallback(
    (dimension: string, value: string) => {
      setSelections((prev) => ({ ...prev, [dimension]: value }));
      setQuantity(1);
    },
    [],
  );

  const handleAddToCart = useCallback(() => {
    if (selectedSku) {
      onAddToCart(selectedSku.id, quantity);
    }
  }, [selectedSku, quantity, onAddToCart]);

  // Compute disabled options for each dimension
  const disabledOptionsMap = useMemo(() => {
    const map: Record<string, Set<string>> = {};
    for (const dim of product.variantDimensions) {
      map[dim] = computeDisabledOptions(product, selections, dim);
    }
    return map;
  }, [product, selections]);

  return (
    <div className="product-info">
      <h1 className="product-info__name">{product.name}</h1>

      <p className="product-info__price">
        {selectedSku ? `$${selectedSku.price.toLocaleString()}` : '—'}
      </p>

      <p
        className={`product-info__stock ${
          isOutOfStock ? 'product-info__stock--out' : 'product-info__stock--in'
        }`}
      >
        {!selectedSku
          ? 'Please select a valid combination'
          : isOutOfStock
            ? 'Out of Stock'
            : `In Stock (${selectedSku.stock} available)`}
      </p>

      {product.variantDimensions.map((dim) => (
        <VariantSelector
          key={dim}
          label={dim}
          options={product.variantOptions[dim]}
          selected={selections[dim]}
          disabledOptions={disabledOptionsMap[dim]}
          onChange={(val) => handleVariantChange(dim, val)}
        />
      ))}

      {!isOutOfStock && (
        <QuantityControl
          value={quantity}
          min={1}
          max={selectedSku!.stock}
          onChange={setQuantity}
        />
      )}

      <AddToCartButton
        addState={addState}
        disabled={isAddDisabled}
        onAddToCart={handleAddToCart}
        onDismissFeedback={onDismissFeedback}
      />
    </div>
  );
};

export default ProductInfo;
