"use client";

import { useState } from "react";
import ProductImage from "./ProductImage";
import { Icon } from "./Icon";

export default function ProductGallery({
  images,
  alt,
  badge,
}: {
  images: string[];
  alt: string;
  badge: string;
}) {
  const [index, setIndex] = useState(0);
  const [liked, setLiked] = useState(false);

  return (
    <div className="gallery">
      <div className="gallery-stage">
        <ProductImage
          key={index}
          src={images[index]}
          alt={alt}
          priority
          sizes="(min-width: 1024px) 50vw, 100vw"
        />
        <span className="pill gallery-badge">
          <span className="dot" />
          {badge}
        </span>
        <button
          type="button"
          className="gallery-like"
          aria-pressed={liked}
          aria-label="إضافة للمفضلة"
          onClick={() => setLiked((v) => !v)}
        >
          <Icon name="heart" size={18} fill={liked ? "currentColor" : "none"} />
        </button>
        {images.length > 1 && (
          <div className="gallery-dots">
            {images.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`عرض الصورة ${i + 1}`}
                className={i === index ? "active" : undefined}
                onClick={() => setIndex(i)}
              />
            ))}
          </div>
        )}
      </div>

      {images.length > 1 && (
        <div className="gallery-thumbs">
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              aria-label={`عرض الصورة ${i + 1}`}
              aria-current={i === index}
              className={i === index ? "active" : undefined}
              onClick={() => setIndex(i)}
            >
              <ProductImage src={src} alt="" sizes="120px" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
