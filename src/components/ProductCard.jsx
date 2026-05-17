import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../data/menu';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const [isAdded, setIsAdded] = useState(false);

  const handleAdd = () => {
    addToCart(product);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1500);
  };

  return (
    <div className="product-card glass-panel animate-fade-in">
      <div className="product-image-container">
        <img src={product.image} alt={product.name} className="product-image" loading="lazy" />
        {product.popular && <span className="badge-popular">Popular</span>}
      </div>
      
      <div className="product-content">
        <h4 className="product-title">{product.name}</h4>
        <p className="product-desc">{product.description}</p>
        
        <div className="product-footer">
          <span className="product-price">{formatPrice(product.price)}</span>
          <button 
            className={`btn-add ${isAdded ? 'added' : ''}`} 
            onClick={handleAdd}
            disabled={isAdded}
          >
            {isAdded ? 'Agregado' : <><Plus size={18} /> Agregar</>}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
