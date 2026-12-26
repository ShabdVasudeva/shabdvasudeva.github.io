import { SafeImage } from "./SafeImage";

const BASE = "https://gitranks.com/badge";

/**
 * A live GitRanks badge. It follows the site's theme toggle, not the OS setting,
 * which is why this uses two images instead of <picture>.
 */
export function GitRanksBadge({
  path,
  href,
  label,
  query = "",
}: {
  /** e.g. "user/ShabdVasudeva/month.svg" */
  path: string;
  href: string;
  /** Alt text. Leave out numbers, which change. */
  label: string;
  query?: string;
}) {
  return (
    <a className="block w-fit max-w-full" href={href} target="_blank" rel="noopener noreferrer">
      {(["dark", "light"] as const).map((theme) => (
        <span key={theme} className={`only-${theme} max-w-full`}>
          <SafeImage
            className="h-auto max-w-full"
            src={`${BASE}/${path}?${query ? `${query}&` : ""}theme=${theme}`}
            alt={label}
            loading="lazy"
            fallback={<span className="text-sm underline">{label}</span>}
          />
        </span>
      ))}
    </a>
  );
}
