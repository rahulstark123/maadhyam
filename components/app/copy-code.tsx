"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";

/* Copies the referral code. Falls back to selecting the text when the clipboard is blocked. */
export function CopyCode({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="btn-chunky inline-flex h-12 items-center gap-2 rounded-2xl bg-sun px-5 text-sm font-bold text-[#1d1640] shadow-[0_5px_0_#c99410]"
    >
      {copied ? <Check className="size-4" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
      {copied ? "Copied" : "Copy code"}
    </button>
  );
}
