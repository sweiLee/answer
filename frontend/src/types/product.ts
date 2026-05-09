/** A single variant dimension key-value pair */
export type VariantOption = Record<string, string>;

/** Represents one Stock Keeping Unit with its own price and stock */
export interface Sku {
  id: string;
  price: number;
  stock: number;
  attributes: VariantOption;
  imageUrl?: string;
}

/** Full product detail shape returned by the API */
export interface Product {
  id: string;
  name: string;
  description: string;
  /** Default image shown when no variant-specific image is selected */
  defaultImage: string;
  /** Unique variant dimension names, e.g. ["Color", "Storage"] */
  variantDimensions: string[];
  /** All possible values for each dimension */
  variantOptions: Record<string, string[]>;
  /** Every SKU belonging to this product */
  skus: Sku[];
}

/** Payload sent to the Add-to-Cart API */
export interface AddToCartPayload {
  skuId: string;
  quantity: number;
}

/** Response returned by the Add-to-Cart API */
export interface AddToCartResponse {
  success: boolean;
  cartCount: number;
  message?: string;
}

/** Union of the possible async states for a data fetch */
export type AsyncState<T> =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'success'; data: T };
