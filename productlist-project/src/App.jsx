import React, { useState } from 'react';
import productsData from './data/products';
import ProductList from './components/ProductList';
import SearchBar from './components/Searchbar';
import Filter from './components/Filter';
import Sort from './components/Sort';
import './App.css';
import './productList.css'

const App = () => {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [sort, setSort] = useState('');
  const [products] = useState(productsData);

  const categories = [...new Set(products.map((p) => p.category))];

  // Filtered and sorted products
  const filteredProducts = products
    .filter((p) => p.name.toLowerCase().includes(search.toLowerCase()))
    .filter((p) => (category ? p.category === category : true))
    .sort((a, b) => {
      if (sort === 'priceLow') return a.price - b.price;
      if (sort === 'priceHigh') return b.price - a.price;
      if (sort === 'ratingHigh') return b.rating - a.rating;
      return 0;
    });

  const handleAddToCart = (name) => {
    console.log(`${name} added to cart`);
  };

  return (
    <div className="App">
      <header>
        <h1>🛒 Product Listing</h1>
      </header>

      <div className="controls">
        <SearchBar search={search} setSearch={setSearch} />
        <Filter category={category} setCategory={setCategory} categories={categories} />
        <Sort sort={sort} setSort={setSort} />
      </div>

      <ProductList products={filteredProducts} onAddToCart={handleAddToCart} />
    </div>
  );
};

export default App;
