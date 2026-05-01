import "./ProductCard.css";

export default function ProductSkeleton() {
  return (
    <div className="product-card" style={{ pointerEvents: "none" }}>
      <div className="product-card__img-wrap">
        <div className="product-card__shimmer" />
      </div>
      <div className="product-card__body">
        <div
          style={{
            height: 14,
            background: "var(--color-bg-skeleton)",
            borderRadius: 4,
            width: "75%",
            marginBottom: 10,
          }}
        />
        <div
          style={{
            height: 12,
            background: "var(--color-bg-skeleton)",
            borderRadius: 4,
            width: "40%",
          }}
        />
      </div>
    </div>
  );
}
