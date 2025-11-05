import React from 'react';

const Filter = ({ category, setCategory, categories }) => {
  return (
    <select value={category} onChange={(e) => setCategory(e.target.value)}>
      <option value="">All Categories</option>
      {categories.map((c, index) => (
        <option key={index} value={c}>{c}</option>
      ))}
    </select>
  );
};

export default Filter;
