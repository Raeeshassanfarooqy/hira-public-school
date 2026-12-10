"use client";

import { useEffect, useRef, useState } from "react";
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
  const containerRef = useRef<HTMLSpanElement>(null);
  const [loaded, setLoaded] = useState(false);
  const [inView, setInView] = useState(Boolean(priority));

  useEffect(() => {
    if (priority) {
      setInView(true);
      return;
    }
    const el = containerRef.current;
    if (!el) {
      setInView(true);
      return;
    }

    const rect = el.getBoundingClientRect();
    const vh = window.innerHeight || 900;
    if (rect.top < vh + 220 && rect.bottom > -220) {
      setInView(true);
      return;
    }

    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0, rootMargin: "220px 0px 220px 0px" }
    );

    observer.observe(el);

    const safetyTimer = window.setTimeout(() => {
      setInView(true);
    }, 800);

    return () => {
      window.clearTimeout(safetyTimer);
      observer.disconnect();
    };
  }, [priority]);

  return (
    <span
      ref={containerRef}
      className={[
        "smooth-image relative block overflow-hidden bg-[#EFF7FE]",
        props.fill ? "h-full w-full" : "",
        wrapperClassName,
      ]
        .filter(Boolean)
        .join(" ")}
      data-loaded={loaded ? "true" : "false"}
      data-inview={inView ? "true" : "false"}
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
