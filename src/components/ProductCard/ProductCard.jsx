import { useState } from "react";
import { useNavigate } from "react-router-dom";
import StarRating from "../StarRating";
import "./ProductCard.css";

export default function ProductCard({ product }) {
  const [imgLoaded, setImgLoaded] = useState(false);
  const navigate = useNavigate();

  const originalPrice =
    product.discountPercentage > 5
      ? (product.price / (1 - product.discountPercentage / 100)).toFixed(2)
      : null;

  return (
    <div className="product-card" onClick={() => navigate(`/product/${product.id}`)}>
      {product.discountPercentage > 5 && (
        <span className="product-card__badge">
          -{Math.round(product.discountPercentage)}%
        </span>
      )}

      <div className="product-card__img-wrap">
        {!imgLoaded && <div className="product-card__shimmer" />}
        <img
          src={product.thumbnail}
          alt={product.title}
          loading="lazy"
          className="product-card__img"
          style={{ opacity: imgLoaded ? 1 : 0 }}
          onLoad={() => setImgLoaded(true)}
        />
      </div>

      <div className="product-card__body">
        <div className="product-card__brand">
          {product.brand || product.category}
        </div>
        <div className="product-card__title">{product.title}</div>

        <div className="product-card__price-row">
          <span className="product-card__price">${product.price}</span>
          {originalPrice && (
            <span className="product-card__original-price">${originalPrice}</span>
          )}
        </div>

        <StarRating rating={product.rating} />
      </div>
    </div>
  );
}
