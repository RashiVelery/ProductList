import React from 'react';

const Sort = ({ sort, setSort }) => {
  return (
    <select value={sort} onChange={(e) => setSort(e.target.value)}>
      <option value="">Sort By</option>
      <option value="priceLow">Price: Low to High</option>
      <option value="priceHigh">Price: High to Low</option>
      <option value="ratingHigh">Rating: High to Low</option>
    </select>
  );
};

export default Sort;
