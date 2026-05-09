import type { AddToCartPayload, AddToCartResponse } from '../types/product';

/** In-memory cart counter to simulate server-side state. */
let serverCartCount = 0;

/**
 * Simulates an Add-to-Cart API call.
 * Validates the payload and returns the updated cart count.
 */
export async function addToCart(
  payload: AddToCartPayload,
): Promise<AddToCartResponse> {
  // Simulate network latency
  const delay = 300 + Math.random() * 400;
  await new Promise((resolve) => setTimeout(resolve, delay));

  // Basic validation
  if (!payload.skuId) {
    throw new Error('SKU ID is required.');
  }
  if (payload.quantity < 1) {
    throw new Error('Quantity must be at least 1.');
  }

  // 10% chance of simulated failure to test error handling
  if (Math.random() < 0.1) {
    throw new Error('Unable to add item to cart. Please try again.');
  }

  serverCartCount += payload.quantity;

  // Fire a mock analytics event in production this would go to a real service
  if (typeof window !== 'undefined') {
    console.log('[analytics] add_to_cart', {
      skuId: payload.skuId,
      quantity: payload.quantity,
      timestamp: new Date().toISOString(),
    });
  }

  return {
    success: true,
    cartCount: serverCartCount,
    message: `${payload.quantity} item(s) added to your cart.`,
  };
}
