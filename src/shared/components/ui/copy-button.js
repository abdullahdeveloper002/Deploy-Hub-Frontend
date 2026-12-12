"use client";

import { Check, Copy } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

export default function CopyButton({ value, label }) {
  const t = useTranslations("common");
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard can be blocked (e.g. non-HTTPS); the value is still selectable.
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={copied ? t("copied") : (label ?? t("copy"))}
      data-tip={copied ? t("copied") : (label ?? t("copy"))}
      className="flex size-8 shrink-0 pointer-coarse:size-10 items-center justify-center rounded-(--radius-control) text-fg-muted transition-colors hover:bg-muted hover:text-foreground"
    >
      {copied ? <Check className="size-3.5 text-brand-fg" /> : <Copy className="size-3.5" />}
    </button>
  );
}
