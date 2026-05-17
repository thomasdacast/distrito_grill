import React from 'react';
import { categories } from '../data/menu';
import './Sidebar.css';

const Sidebar = ({ isOpen, onClose, activeCategory, setActiveCategory }) => {
  const handleCategoryClick = (categoryId) => {
    setActiveCategory(categoryId);
    if (window.innerWidth <= 768) {
      onClose();
    }
  };

  return (
    <>
      <div className={`sidebar-overlay ${isOpen ? 'open' : ''}`} onClick={onClose} />
      <aside className={`sidebar glass-panel ${isOpen ? 'open' : ''}`}>
        <h3 className="sidebar-title">Menú</h3>
        <ul className="category-list">
          {categories.map((category) => (
            <li key={category.id}>
              <button 
                className={`category-btn ${activeCategory === category.id ? 'active' : ''}`}
                onClick={() => handleCategoryClick(category.id)}
              >
                <span className="category-icon">{category.icon}</span>
                <span className="category-name">{category.name}</span>
              </button>
            </li>
          ))}
        </ul>
      </aside>
    </>
  );
};

export default Sidebar;
