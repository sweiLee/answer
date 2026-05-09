import React from 'react';

interface ProductDescriptionProps {
  description: string;
}

const ProductDescription: React.FC<ProductDescriptionProps> = ({ description }) => {
  return (
    <section className="product-description">
      <h2>Description</h2>
      <p>{description}</p>
    </section>
  );
};

export default ProductDescription;
