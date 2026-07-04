import React from 'react';
import './ProductCard.css';

const ProductCard = ({ product, onAddToCart, onClick }) => {
  const discount = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  function getDefaultLocale(currencyCode) {
        const currencyLocaleMap = {
            USD: 'en-US',
            IDR: 'id-ID',
            EUR: 'de-DE',
            JPY: 'ja-JP',
            GBP: 'en-GB',
            CNY: 'zh-CN',
            AUD: 'en-AU'
        };

        return currencyLocaleMap[currencyCode] || 'en-US'; // fallback ke en-US
  }
  
  function formatCurrency(amount, currencyCode, locale = getDefaultLocale(currencyCode)) {
        return new Intl.NumberFormat(locale, {
            style: 'currency',
            currency: currencyCode,
            maximumFractionDigits: 2
        }).format(amount);
    }

  return (
    <div className="product-card" onClick={() => onClick(product.id)}>
      {/* Product Image */}
      <div className="product-image">
        <img src={product.image} alt={product.name} />
        {!product.stock || product.stock == 0 && (
          <div className="out-of-stock">Out of Stock</div>
        )}
        {/* {product.tags.map(tag => (
          <div key={tag} className={`product-tag ${tag}`}>
            {tag.charAt(0).toUpperCase() + tag.slice(1)}
          </div>
        ))} */}
        {discount > 0 && (
          <div className="discount-badge">-{discount}%</div>
        )}
      </div>

      {/* Product Info */}
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-description">{product.description}</p>
        
        {/* Rating */}
        <div className="product-rating">
          <div className="stars">
            {[...Array(5)].map((_, i) => (
              <svg
                key={i}
                className={`star ${i < Math.floor(product.rating) ? 'filled' : ''}`}
                viewBox="0 0 24 24"
              >
                <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
              </svg>
            ))}
          </div>
          <span className="rating-text">
            {product.rating} ({product.reviewCount})
          </span>
        </div>

        {/* Price */}
        <div className="product-price">
          <span className="current-price">{`${formatCurrency(product.price, 'IDR')}`}</span>
          {product.originalPrice && product.originalPrice > product.price && (
            <span className="original-price">${product.originalPrice.toFixed(2)}</span>
          )}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="product-actions" onClick={(e) => e.stopPropagation()}>
        <button 
          className="add-to-cart-btn"
          onClick={() => onAddToCart(product.id)}
          disabled={!product.stock || product.stock == 0}
        >
          {product.stock > 0 ? 'Tambah ke Keranjang' : 'Habis'}
        </button>
        <button className="wishlist-btn">
          <svg className="heart-icon" viewBox="0 0 24 24">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
          </svg>
        </button>
      </div>
    </div>
  );
};

export default ProductCard;