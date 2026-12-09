"use client";

import { useState } from "react";
import Image, { ImageProps } from "next/image";

interface SmoothImageProps extends ImageProps {
  wrapperClassName?: string;
}

export function SmoothImage({
  className = "",
  wrapperClassName = "",
  priority,
  loading,
  onLoad,
  alt,
  ...props
}: SmoothImageProps) {
  const [loaded, setLoaded] = useState(false);

  return (
    <span
      className={`relative block overflow-hidden bg-[#E5F1F5] ${
        props.fill ? "h-full w-full" : ""
      } ${wrapperClassName}`}
    >
      {!loaded && (
        <span
          aria-hidden="true"
          className="absolute inset-0 animate-pulse bg-gradient-to-r from-[#DFEDF2] via-[#F3F9FB] to-[#DFEDF2]"
        />
      )}
      <Image
        alt={alt}
        priority={priority}
        loading={priority ? undefined : loading ?? "lazy"}
        decoding="async"
        onLoad={(e) => {
          setLoaded(true);
          onLoad?.(e);
        }}
        className={`transition-all duration-500 ease-out ${
          loaded ? "scale-100 opacity-100 blur-0" : "scale-[1.03] opacity-0 blur-[2px]"
        } ${className}`}
        {...props}
      />
    </span>
  );
}
