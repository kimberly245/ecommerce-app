import { useState, useEffect } from "react";
import "./ImageGallery.css";

export default function ImageGallery({ images }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [imgLoaded, setImgLoaded] = useState(false);
  const total = images?.length || 0;

  useEffect(() => {
    setImgLoaded(false);
  }, [activeIndex]);

  if (!total) return null;

  return (
    <div className="gallery">
      <div className="gallery__main">
        {!imgLoaded && <div className="gallery__shimmer" />}
        <img
          src={images[activeIndex]}
          alt=""
          className="gallery__main-img"
          style={{ opacity: imgLoaded ? 1 : 0 }}
          onLoad={() => setImgLoaded(true)}
        />
      </div>

      {total > 1 && (
        <div className="gallery__thumbs">
          {images.map((img, i) => (
            <div
              key={i}
              className={`gallery__thumb ${i === activeIndex ? "gallery__thumb--active" : ""}`}
              onClick={() => setActiveIndex(i)}
            >
              <img src={img} alt="" />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
