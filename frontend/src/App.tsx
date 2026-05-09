import React, { useState, useCallback, useMemo } from 'react';
import { useProduct } from './hooks/useProduct';
import { useCart } from './hooks/useCart';
import CartBadge from './components/CartBadge';
import ProductImage from './components/ProductImage';
import ProductInfo from './components/ProductInfo';
import ProductDescription from './components/ProductDescription';
import './App.css';

const PRODUCT_ID = 'pixel-9-pro';

const App: React.FC = () => {
  const productState = useProduct(PRODUCT_ID);
  const { cartCount, addState, addItem, resetAddState } = useCart();

  // Keep track of current variant image URL
  const [variantImage, setVariantImage] = useState<string | undefined>();

  const handleAddToCart = useCallback(
    (skuId: string, quantity: number) => {
      addItem({ skuId, quantity });
    },
    [addItem],
  );

  const handleDismissFeedback = useCallback(() => {
    resetAddState();
  }, [resetAddState]);

  // When product loads, find the image for the first SKU (first variant)
  const currentSkuImage = useMemo(() => {
    if (productState.status !== 'success') return undefined;
    return variantImage ?? productState.data.defaultImage;
  }, [productState, variantImage]);

  return (
    <div className="app">
      <header className="app__header">
        <span className="app__logo">TechStore</span>
        <CartBadge count={cartCount} />
      </header>

      <main className="app__main">
        {productState.status === 'loading' && (
          <div className="app__state">
            <div className="spinner" />
            <p>Loading product details...</p>
          </div>
        )}

        {productState.status === 'error' && (
          <div className="app__state app__state--error">
            <p>Something went wrong: {productState.message}</p>
            <button type="button" onClick={productState.refetch}>
              Try Again
            </button>
          </div>
        )}

        {productState.status === 'success' && (
          <div className="pdp">
            <div className="pdp__gallery">
              <ProductImage
                src={currentSkuImage ?? productState.data.defaultImage}
                alt={productState.data.name}
              />
            </div>
            <div className="pdp__details">
              <ProductInfo
                product={productState.data}
                addState={addState}
                onAddToCart={handleAddToCart}
                onDismissFeedback={handleDismissFeedback}
              />
            </div>
          </div>
        )}

        {productState.status === 'success' && (
          <ProductDescription description={productState.data.description} />
        )}
      </main>

      <footer className="app__footer">
        <p>&copy; 2026 TechStore. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default App;
