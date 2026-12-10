"use client";

interface RevealOnScrollProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
}

export function RevealOnScroll({
  children,
  className = "",
}: RevealOnScrollProps) {
  return <div className={className}>{children}</div>;
}
