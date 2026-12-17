import { useEffect, useRef, useState } from 'react';
import './ProductCard.css';

function ProductCard({ product, onAddToCart }) {
  const [isAdded, setIsAdded] = useState(false);
  const addedTimer = useRef(null);

  useEffect(() => () => clearTimeout(addedTimer.current), []);

  const handleAddToCart = () => {
    setIsAdded(true);
    onAddToCart?.();
    clearTimeout(addedTimer.current);
    addedTimer.current = setTimeout(() => setIsAdded(false), 2000);
  };

  return (
    <div className="product-card">
      <div className="product-image">
        <img src={product.image} alt={product.name} />
        {product.badge && <span className="badge">{product.badge}</span>}
      </div>
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-description">{product.description}</p>
        <div className="product-footer">
          <span className="product-price">${product.price.toFixed(2)}</span>
          <button 
            className={`add-to-cart ${isAdded ? 'added' : ''}`}
            onClick={handleAddToCart}
          >
            {isAdded ? 'Added!' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
