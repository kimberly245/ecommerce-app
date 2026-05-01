import "./StarRating.css";

export default function StarRating({ rating, size = 14 }) {
  const stars = [];

  for (let i = 1; i <= 5; i++) {
    const fill = rating >= i ? 1 : rating >= i - 0.5 ? 0.5 : 0;
    stars.push(
      <span key={i} className="star-icon" style={{ width: size, height: size }}>
        <svg width={size} height={size} viewBox="0 0 20 20" className="star-bg">
          <polygon points="10,1 12.9,7 19.5,7.6 14.5,12 16,18.5 10,15 4,18.5 5.5,12 0.5,7.6 7.1,7" />
        </svg>
        {fill > 0 && (
          <svg
            width={size}
            height={size}
            viewBox="0 0 20 20"
            className="star-fill"
            style={{ clipPath: fill === 0.5 ? "inset(0 50% 0 0)" : "none" }}
          >
            <polygon points="10,1 12.9,7 19.5,7.6 14.5,12 16,18.5 10,15 4,18.5 5.5,12 0.5,7.6 7.1,7" />
          </svg>
        )}
      </span>
    );
  }

  return (
    <span className="star-rating">
      {stars}
      <span className="star-value" style={{ fontSize: size - 2 }}>
        ({rating})
      </span>
    </span>
  );
}
