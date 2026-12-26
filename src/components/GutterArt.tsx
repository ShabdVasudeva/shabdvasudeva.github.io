/**
 * Editorial line art for the empty page margins. It is at most 48px wide and
 * sits inside the 80px section padding, so it cannot reach text or cards.
 * Hidden below md, where the margin is only 16px.
 */
type Variant = "ticks" | "wave" | "bracket" | "dots";

function Art({ variant }: { variant: Variant }) {
  if (variant === "ticks") {
    return (
      <svg width="48" height="240" viewBox="0 0 48 240" fill="none" stroke="currentColor">
        <path d="M12 0V240" />
        {Array.from({ length: 25 }, (_, i) => (
          <path key={i} d={`M12 ${i * 10}h${i % 5 === 0 ? 16 : 7}`} />
        ))}
        <path d="M6 120h12M12 114v12" />
      </svg>
    );
  }
  if (variant === "wave") {
    return (
      <svg width="48" height="320" viewBox="0 0 48 320" fill="none" stroke="currentColor">
        {[0, 10, 20].map((x) => (
          <path key={x} d={`M${8 + x} 0C${-6 + x} 60 ${34 + x} 100 ${14 + x} 160S${-4 + x} 260 ${16 + x} 320`} />
        ))}
      </svg>
    );
  }
  if (variant === "bracket") {
    return (
      <svg width="48" height="160" viewBox="0 0 48 160" fill="none" stroke="currentColor">
        <path d="M32 2H14v40M32 158H14v-40M14 70v20" />
        <circle cx="32" cy="80" r="3" />
      </svg>
    );
  }
  return (
    <svg width="48" height="96" viewBox="0 0 48 96" fill="currentColor">
      {Array.from({ length: 32 }, (_, i) => (
        <circle key={i} cx={6 + (i % 4) * 12} cy={6 + Math.floor(i / 4) * 12} r="1.2" />
      ))}
    </svg>
  );
}

export function GutterArt({
  variant,
  side,
  position = "top-24",
}: {
  variant: Variant;
  side: "left" | "right";
  position?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute hidden text-on-surface-variant opacity-25 md:block ${position} ${side === "left" ? "left-4" : "right-4 -scale-x-100"}`}
    >
      <Art variant={variant} />
    </div>
  );
}
