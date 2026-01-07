"use client";

import { useState } from "react";
import Image from "next/image";

interface ImageSectionProps {
  image: string;
  alt: string;
  overlay?: boolean;
  children?: React.ReactNode;
  className?: string;
}

export default function ImageSection({
  image,
  alt,
  overlay = true,
  children,
  className = "",
}: ImageSectionProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-400 to-primary-600" />
        {!imageError && (
          <Image
            src={image}
            alt={alt}
            fill
            className="object-cover"
            onError={() => setImageError(true)}
            unoptimized
          />
        )}
        {overlay && (
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent" />
        )}
      </div>
      {children && (
        <div className="relative z-10">
          {children}
        </div>
      )}
    </div>
  );
}

