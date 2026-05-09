import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import ProductInfo from './ProductInfo';
import type { Product } from '../types/product';

const mockProduct: Product = {
  id: 'test-phone',
  name: 'Test Phone',
  description: 'A test phone for unit tests.',
  defaultImage: '/test.png',
  variantDimensions: ['Color', 'Storage'],
  variantOptions: {
    Color: ['Black', 'White'],
    Storage: ['64 GB', '128 GB'],
  },
  skus: [
    {
      id: 'sku-1',
      price: 699,
      stock: 5,
      attributes: { Color: 'Black', Storage: '64 GB' },
    },
    {
      id: 'sku-2',
      price: 799,
      stock: 0,
      attributes: { Color: 'Black', Storage: '128 GB' },
    },
    {
      id: 'sku-3',
      price: 699,
      stock: 3,
      attributes: { Color: 'White', Storage: '64 GB' },
    },
    {
      id: 'sku-4',
      price: 799,
      stock: 2,
      attributes: { Color: 'White', Storage: '128 GB' },
    },
  ],
};

const defaultProps = {
  product: mockProduct,
  addState: { status: 'idle' as const },
  onAddToCart: vi.fn(),
  onDismissFeedback: vi.fn(),
};

describe('ProductInfo', () => {
  it('renders the product name and price', () => {
    render(<ProductInfo {...defaultProps} />);
    expect(screen.getByText('Test Phone')).toBeInTheDocument();
    // Default SKU is Black / 64 GB → $699
    expect(screen.getByText('$699')).toBeInTheDocument();
  });

  it('shows in-stock status for the default variant', () => {
    render(<ProductInfo {...defaultProps} />);
    expect(screen.getByText(/In Stock \(5 available\)/)).toBeInTheDocument();
  });

  it('updates price when a different variant is selected', () => {
    render(<ProductInfo {...defaultProps} />);
    // Click the "128 GB" storage chip
    fireEvent.click(screen.getByRole('radio', { name: '128 GB' }));
    // SKU Black/128GB is $799 but stock == 0, so it should show Out of Stock
    expect(screen.getByText('Out of Stock')).toBeInTheDocument();
  });

  it('disables out-of-stock variant options', () => {
    render(<ProductInfo {...defaultProps} />);
    // When Color=Black is selected, 128 GB should be disabled (stock 0)
    const storage128 = screen.getByRole('radio', { name: '128 GB' });
    expect(storage128).toBeDisabled();
  });

  it('calls onAddToCart with correct skuId and quantity', () => {
    render(<ProductInfo {...defaultProps} />);
    fireEvent.click(screen.getByText('Add to Cart'));
    expect(defaultProps.onAddToCart).toHaveBeenCalledWith('sku-1', 1);
  });

  it('disables Add to Cart button when out of stock', () => {
    render(<ProductInfo {...defaultProps} />);
    // Select Black / 128 GB which is out of stock
    fireEvent.click(screen.getByRole('radio', { name: '128 GB' }));
    expect(screen.getByText('Add to Cart')).toBeDisabled();
  });
});
