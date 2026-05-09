import type { Product } from '../types/product';
import productData from '../data/product.json';

/**
 * Simulates fetching product detail from an API.
 * Deliberately introduces a delay and a small chance of failure
 * so the UI can demonstrate loading and error states.
 */
export async function fetchProduct(productId: string): Promise<Product> {
  // Simulate network latency (800–1500 ms)
  const delay = 800 + Math.random() * 700;
  await new Promise((resolve) => setTimeout(resolve, delay));

  // 10% chance of simulated server error to show the error state
  if (Math.random() < 0.1) {
    throw new Error('Failed to load product details. Please try again.');
  }

  // In production this would be: fetch(`/api/products/${productId}`)
  if (productData.id !== productId) {
    throw new Error(`Product "${productId}" not found.`);
  }

  return productData as Product;
}
