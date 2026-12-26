"use client";

import { useEffect, useRef, useState, type ImgHTMLAttributes, type ReactNode } from "react";

/** A remote image that is replaced by a fallback instead of showing as broken. */
export function SafeImage({
  fallback,
  alt,
  ...props
}: ImgHTMLAttributes<HTMLImageElement> & { fallback: ReactNode; alt: string }) {
  const [failed, setFailed] = useState(false);
  const ref = useRef<HTMLImageElement>(null);

  // The image can fail before React hydrates, in which case onError never fires.
  useEffect(() => {
    const img = ref.current;
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  }, []);

  if (failed) return <>{fallback}</>;

  // eslint-disable-next-line @next/next/no-img-element
  return <img {...props} ref={ref} alt={alt} onError={() => setFailed(true)} />;
}
