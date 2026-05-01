import { useParams, useNavigate } from "react-router-dom";
import { useProductDetail } from "../../hooks";
import Header from "../../components/Header";
import ImageGallery from "../../components/ImageGallery";
import StarRating from "../../components/StarRating";
import Loader from "../../components/Loader";
import "./ProductDetail.css";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { product, loading, error } = useProductDetail(id);

  if (loading) {
    return (
      <>
        <Header />
        <Loader />
      </>
    );
  }

  if (error) {
    return (
      <>
        <Header />
        <main className="detail-main">
          <div className="detail-error">Error: {error}</div>
        </main>
      </>
    );
  }

  if (!product) return null;

  const originalPrice =
    product.discountPercentage > 5
      ? (product.price / (1 - product.discountPercentage / 100)).toFixed(2)
      : null;

  return (
    <>
      <Header />

      <main className="detail-main">
        <button className="detail-back-btn" onClick={() => navigate(-1)}>
          ← Back to Products
        </button>

        <div className="detail-card">
          {/* Left — Images */}
          <div className="detail-card__images">
            <ImageGallery images={product.images} />
          </div>

          {/* Right — Info */}
          <div className="detail-card__info">
            <div className="detail-category">
              {product.category?.replace(/-/g, " ")}
            </div>

            <h1 className="detail-title">{product.title}</h1>

            <div className="detail-rating-row">
              <StarRating rating={product.rating} size={18} />
              {product.reviews && (
                <span className="detail-review-count">
                  ({product.reviews.length} reviews)
                </span>
              )}
            </div>

            {/* Price */}
            <div className="detail-price-row">
              <span className="detail-price">${product.price}</span>
              {originalPrice && (
                <>
                  <span className="detail-original-price">
                    ${originalPrice}
                  </span>
                  <span className="detail-discount-badge">
                    -{Math.round(product.discountPercentage)}%
                  </span>
                </>
              )}
            </div>

            {/* Meta info */}
            <div className="detail-meta">
              {product.brand && (
                <div className="detail-meta__item">
                  <span className="detail-meta__label">Brand</span>
                  <span className="detail-meta__value">{product.brand}</span>
                </div>
              )}
              {product.stock != null && (
                <div className="detail-meta__item">
                  <span className="detail-meta__label">Stock</span>
                  <span
                    className="detail-meta__value"
                    style={{
                      color:
                        product.stock > 10
                          ? "var(--color-success)"
                          : "var(--color-warning)",
                    }}
                  >
                    {product.stock > 0
                      ? `${product.stock} available`
                      : "Out of stock"}
                  </span>
                </div>
              )}
              {product.warrantyInformation && (
                <div className="detail-meta__item">
                  <span className="detail-meta__label">Warranty</span>
                  <span className="detail-meta__value">
                    {product.warrantyInformation}
                  </span>
                </div>
              )}
            </div>

            {/* Description */}
            <div className="detail-section">
              <h3 className="detail-section__title">Description</h3>
              <p className="detail-description">{product.description}</p>
            </div>

            {/* Tags */}
            {product.tags?.length > 0 && (
              <div className="detail-tags">
                {product.tags.map((tag) => (
                  <span key={tag} className="detail-tag">
                    #{tag}
                  </span>
                ))}
              </div>
            )}

            {/* Reviews */}
            {product.reviews?.length > 0 && (
              <div className="detail-section">
                <h3 className="detail-section__title">Reviews</h3>
                <div className="detail-reviews">
                  {product.reviews.map((review, i) => (
                    <div key={i} className="review-card">
                      <div className="review-card__header">
                        <span className="review-card__name">
                          {review.reviewerName}
                        </span>
                        <StarRating rating={review.rating} size={12} />
                      </div>
                      <p className="review-card__comment">{review.comment}</p>
                      <div className="review-card__date">
                        {new Date(review.date).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </>
  );
}
