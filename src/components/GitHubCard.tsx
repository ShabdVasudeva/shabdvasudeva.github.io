"use client";

import { DATA } from "@/data/portfolio";
import { useGitHub } from "@/lib/github";
import { SafeImage } from "./SafeImage";
import { Stat } from "./Section";
import { TechLogo } from "./TechLogo";

const LANGUAGE_ICON: Record<string, string> = {
  Java: "java",
  Kotlin: "kotlin",
  "C++": "cplusplus",
  C: "c",
  Rust: "https://cdn.simpleicons.org/rust/dea584",
  Python: "python",
  JavaScript: "javascript",
  TypeScript: "typescript",
  Dart: "dart",
  HTML: "html5",
  CSS: "css3",
  Shell: "bash",
};

export function GitHubCard() {
  const { status, user, repos } = useGitHub();
  const own = repos.filter((r) => !r.fork).slice(0, 6);
  const profile = `https://github.com/${DATA.github}`;

  return (
    <div className="reveal min-w-0 border-b border-r border-outline-variant/30 p-8 md:p-10 lg:col-span-7">
      <div className="mb-6 flex items-center gap-4">
        <SafeImage
          className="size-16 rounded-full grayscale"
          src={`${profile}.png`}
          alt=""
          width={64}
          height={64}
          fallback={
            <span className="grid size-16 shrink-0 place-items-center rounded-full border border-outline-variant font-serif text-2xl">
              SV
            </span>
          }
        />
        <div>
          <h3 className="font-serif text-2xl">{user?.name ?? DATA.github}</h3>
          <p className="text-sm text-on-surface-variant">
            {status === "loading" && "Loading profile…"}
            {status === "error" && "Live stats unavailable right now."}
            {status === "ready" && (user?.bio || DATA.role)}
          </p>
        </div>
      </div>

      {user && (
        <div className="mb-6 grid grid-cols-3 border-l border-t border-outline-variant/30 text-center">
          <Stat value={user.public_repos} label="Repos" />
          <Stat value={user.followers} label="Followers" />
          <Stat value={user.following} label="Following" />
        </div>
      )}

      <div className="mb-6 overflow-x-auto border border-outline-variant/30 p-2">
        <SafeImage
          className="contrib-graph w-full min-w-[620px]"
          src={`https://ghchart.rshah.org/111111/${DATA.github}`}
          alt="GitHub contribution graph"
          loading="lazy"
          fallback={
            <a className="block p-3 text-sm underline" href={profile} target="_blank" rel="noopener noreferrer">
              See the contribution graph on GitHub
            </a>
          }
        />
      </div>

      <h4 className="mb-3 text-label-sm uppercase tracking-widest text-on-surface-variant">Latest repositories</h4>
      <ul className="divide-y divide-outline-variant/30 border-t border-outline-variant/30">
        {status === "loading" && <li className="py-3 text-sm text-on-surface-variant">Loading…</li>}
        {status === "error" && (
          <li className="py-3 text-sm text-on-surface-variant">
            Could not load repositories.{" "}
            <a className="underline" href={profile} target="_blank" rel="noopener noreferrer">
              Open GitHub
            </a>
          </li>
        )}
        {own.map((r) => (
          <li key={r.name}>
            <a
              className="flex items-center gap-4 px-2 py-3 transition-colors hover:bg-primary-fixed/40"
              href={r.html_url}
              target="_blank"
              rel="noopener noreferrer"
            >
              <TechLogo name={r.language ?? r.name} icon={r.language ? LANGUAGE_ICON[r.language] : undefined} />
              <span className="min-w-0 flex-1">
                <b className="block truncate">{r.name}</b>
                <span className="block truncate text-xs text-on-surface-variant">
                  {r.description || r.language || "No description"}
                </span>
              </span>
              <span className="whitespace-nowrap text-xs text-on-surface-variant">★ {r.stargazers_count}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
