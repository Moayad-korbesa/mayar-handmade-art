"use client";

import Image from "next/image";
import { useState } from "react";

const PLACEHOLDER = "/images/placeholder.svg";

/** Fills its (position: relative) parent. Falls back to a placeholder if the file is missing. */
export default function ProductImage({
  src,
  alt,
  sizes = "(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw",
  priority = false,
}: {
  src: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  return (
    <Image
      src={failed ? PLACEHOLDER : src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      style={{ objectFit: "cover" }}
      onError={() => setFailed(true)}
    />
  );
}
