import React from 'react';

interface ProductImageProps {
  src: string;
  alt: string;
}

const ProductImage: React.FC<ProductImageProps> = ({ src, alt }) => {
  return (
    <div className="product-image">
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onError={(e) => {
          // Fallback to a placeholder on broken image links
          (e.target as HTMLImageElement).src =
            'https://placehold.co/600x600/e2e8f0/64748b?text=No+Image';
        }}
      />
    </div>
  );
};

export default ProductImage;
