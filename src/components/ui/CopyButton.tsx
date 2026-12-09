"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

interface CopyButtonProps {
  value: string;
  label?: string;
}

export function CopyButton({ value, label = "Copy" }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={`Copy ${value}`}
      className="inline-flex items-center gap-1 rounded border border-border bg-surface-muted px-2 py-1 text-[11px] font-semibold text-ink-muted transition-colors hover:border-navy hover:text-navy"
    >
      {copied ? (
        <>
          <Check className="h-3 w-3 text-emerald" aria-hidden="true" />
          <span className="text-emerald-dark">Copied</span>
        </>
      ) : (
        <>
          <Copy className="h-3 w-3" aria-hidden="true" />
          <span>{label}</span>
        </>
      )}
    </button>
  );
}
