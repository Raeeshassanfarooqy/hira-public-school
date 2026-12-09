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
      className={[
        "smooth-image relative block overflow-hidden bg-[#EFF7FE]",
        props.fill ? "h-full w-full" : "",
        wrapperClassName,
      ].filter(Boolean).join(" ")}
      data-loaded={loaded ? "true" : "false"}
    >
      <span className="photo-placeholder absolute inset-0" aria-hidden="true" />
      <Image
        alt={alt}
        priority={priority}
        loading={priority ? undefined : loading ?? "lazy"}
        decoding="async"
        onLoad={(event) => {
          setLoaded(true);
          onLoad?.(event);
        }}
        className={["photo-reveal-image", className].filter(Boolean).join(" ")}
        {...props}
      />
    </span>
  );
}
