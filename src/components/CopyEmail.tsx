"use client";

import { useState } from "react";

export function CopyEmail({ email }: { email: string }) {
  const [label, setLabel] = useState("Copy email");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setLabel("Copied!");
    } catch {
      setLabel(email);
    }
    setTimeout(() => setLabel("Copy email"), 2000);
  };

  return (
    <button
      type="button"
      onClick={copy}
      className="border border-primary px-12 py-6 text-label-sm uppercase tracking-widest text-primary transition-colors hover:bg-primary hover:text-on-primary"
    >
      {label}
    </button>
  );
}
