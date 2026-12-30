"use client";
import { useState } from "react";

export default function Gallery({ images, alt }: { images: string[]; alt: string }) {
  const [active, setActive] = useState(0);
  return (
    <div className="gallery">
      <img className="round main" src={images[active]} alt={alt} />
      {images.length > 1 && (
        <div className="thumbs">
          {images.map((src, i) => (
            <button key={src} type="button" aria-label={`صورة ${i + 1}`} aria-pressed={i === active} onClick={() => setActive(i)}>
              <img src={src} alt="" loading="lazy" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
