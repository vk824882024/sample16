
import { useState } from 'react';
import Box from './Box';
import './CategoryTabs.css'
import PricingCard from './PricingCard';
 // Don't forget to create this CSS file

const CategoryTabs = ({ categories, activeCategory, onSelectCategory }) => {
  
  return (
    <div className="category-tabs-container">
      {categories.map((category) => (
        <button
          key={category}
          className={`category-tab-button ${
            activeCategory === category ? 'active' :"" 
          }`}
          
          onClick={() => onSelectCategory(category)}
        >
          {category}
        </button>
      ))}
  
   
    </div>
  );
};

export default CategoryTabs;