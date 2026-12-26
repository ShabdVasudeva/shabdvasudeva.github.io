"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const DEVICON = "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/";

function sourcesFor(icon?: string): string[] {
  if (!icon) return [];
  if (/^https?:/.test(icon)) return [icon];
  return [`${DEVICON}${icon}/${icon}-original.svg`, `${DEVICON}${icon}/${icon}-plain.svg`];
}

/** Remote logo that steps through its sources and ends on a text monogram. */
export function TechLogo({ name, icon, size = 24 }: { name: string; icon?: string; size?: number }) {
  const sources = sourcesFor(icon);
  const [index, setIndex] = useState(0);
  const ref = useRef<HTMLImageElement>(null);
  const next = useCallback(() => setIndex((i) => i + 1), []);

  // An image can fail before React hydrates, in which case onError never fires.
  useEffect(() => {
    const img = ref.current;
    if (img && img.complete && img.naturalWidth === 0) next();
  }, [index, next]);

  if (index >= sources.length) {
    return (
      <span
        aria-hidden="true"
        className="logo inline-grid shrink-0 place-items-center border border-outline-variant font-serif leading-none"
        style={{ width: size, height: size, fontSize: Math.max(9, size * 0.42) }}
      >
        {name.slice(0, 2)}
      </span>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      key={sources[index]}
      ref={ref}
      className="logo shrink-0 object-contain"
      src={sources[index]}
      width={size}
      height={size}
      style={{ width: size, height: size }}
      loading="lazy"
      alt=""
      onError={next}
    />
  );
}
