import type { ReactNode } from "react";

/** Full-width wrapper so gutter art is positioned against the centred column. */
export function Section({
  id,
  children,
  art,
  border = true,
  padding = "py-section-padding-md",
  className = "",
}: {
  id?: string;
  children: ReactNode;
  art?: ReactNode;
  border?: boolean;
  padding?: string;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={`relative mx-auto max-w-container-max px-margin-mobile md:px-section-padding-md ${padding} ${border ? "border-t border-outline-variant/30" : ""} ${className}`}
    >
      {art}
      {children}
    </section>
  );
}

export function SectionHeading({ title, note }: { title: string; note: string }) {
  return (
    <div className="reveal mb-12 flex flex-wrap items-end justify-between gap-4 border-b border-outline-variant/30 pb-4">
      <h2 className="font-serif text-headline-lg">{title}</h2>
      <span className="text-label-sm uppercase tracking-widest text-on-surface-variant">{note}</span>
    </div>
  );
}

export function Stat({ value, label }: { value: ReactNode; label: string }) {
  return (
    <div className="border-b border-r border-outline-variant/30 p-4">
      <b className="block text-2xl font-semibold lining-nums tabular-nums">{value}</b>
      <span className="text-xs text-on-surface-variant">{label}</span>
    </div>
  );
}
