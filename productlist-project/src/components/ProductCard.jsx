import React from 'react'

const ProductCard = ({ product, onAddToCart }) =>{
  return (
    <div>
       <div className="product-card">
      <img src={product.image} alt={product.name} />
      <h3>{product.name}</h3>
      <p>💲 {product.price}</p>
      <p>📂 {product.category}</p>
      <p>⭐ {product.rating}</p>
      <button onClick={() => onAddToCart(product.name)}>Add to Cart</button>
    </div>
    </div>
  )
}

export default ProductCard
