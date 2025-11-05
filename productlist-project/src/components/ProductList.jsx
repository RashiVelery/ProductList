import React from 'react';
import ProductCard from './ProductCard';

const ProductList = ({ products, onAddToCart }) => {
  return (
    <div className="product-list">
      {products.length > 0 ? (
        products.map((p) => (
          <ProductCard key={p.id} product={p} onAddToCart={onAddToCart} />
        ))
      ) : (
        <p>No products found!</p>
      )}
    </div>
  );
};

export default ProductList;