"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Check, Copy } from "lucide-react";
import { EMAIL } from "@/lib/site";

export function CopyEmail() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      toast.success("Email copied");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error(`Couldn't copy. The address is ${EMAIL}`);
    }
  };

  const Icon = copied ? Check : Copy;
  return (
    <div className="flex items-center gap-1">
      <a href={`mailto:${EMAIL}`} className="link py-2 break-all">{EMAIL}</a>
      <button
        type="button"
        onClick={copy}
        aria-label="Copy email address"
        className="flex size-11 shrink-0 cursor-pointer items-center justify-center text-brand-muted hover:text-brand-text"
      >
        <Icon className="size-4" />
      </button>
    </div>
  );
}
