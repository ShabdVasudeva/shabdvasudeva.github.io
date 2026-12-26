"use client";

import { DATA, type Project } from "@/data/portfolio";
import { useGitHub } from "@/lib/github";
import type { Repo } from "@/lib/types";
import { GutterArt } from "./GutterArt";
import { Icon } from "./Icons";
import { Section, SectionHeading } from "./Section";

const normalise = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");

function ProjectCard({ project: p, index, repo }: { project: Project; index: number; repo?: Repo }) {
  const url = p.url ?? repo?.html_url;
  const layout = p.featured
    ? "min-h-[400px] lg:col-span-8 lg:row-span-2"
    : "min-h-[320px] lg:col-span-4";

  return (
    <div
      className={`corner reveal group flex flex-col justify-between gap-8 border-b border-r border-outline-variant/30 p-10 hover:bg-primary-fixed md:p-12 ${layout}`}
    >
      <div className="flex justify-between gap-4 text-label-sm text-on-surface-variant">
        <span>
          {String(index + 1).padStart(2, "0")} / {p.category.toUpperCase()}
        </span>
        <span>{p.year ?? (repo ? `★ ${repo.stargazers_count}` : "")}</span>
      </div>
      <div>
        <h3
          className={`mb-4 font-serif transition-transform duration-300 group-hover:translate-x-2 ${p.featured ? "text-5xl font-semibold md:text-7xl" : "text-headline-md"}`}
        >
          {p.name}
        </h3>
        <p className={`max-w-xl text-on-surface-variant ${p.featured ? "text-body-lg" : ""}`}>{p.text}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {p.tech.map((t) => (
            <span key={t} className="border border-outline-variant px-3 py-1 text-xs">
              {t}
            </span>
          ))}
        </div>
        {p.link !== false && (
          <a
            className="mt-8 inline-flex w-fit items-center gap-2 border-b border-primary pb-1 text-label-sm uppercase tracking-widest"
            href={url ?? `https://github.com/${DATA.github}?tab=repositories`}
            target="_blank"
            rel="noopener noreferrer"
          >
            {url ? "View on GitHub" : "All repositories"} <Icon name="right" className="size-4" />
          </a>
        )}
      </div>
    </div>
  );
}

export function Projects() {
  const { repos } = useGitHub();
  const byName = new Map(repos.filter((r) => !r.fork).map((r) => [normalise(r.name), r]));

  return (
    <Section id="work" art={<GutterArt variant="ticks" side="left" position="top-48" />}>
      <SectionHeading title="Selected Work" note="Featured projects" />
      <div className="grid grid-cols-1 border-l border-t border-outline-variant/30 lg:grid-cols-12">
        {DATA.projects.map((p, i) => (
          // Organisation repos have their own URL and must not borrow a personal repo's stars.
          <ProjectCard key={p.name} project={p} index={i} repo={p.url ? undefined : byName.get(normalise(p.name))} />
        ))}
      </div>
    </Section>
  );
}
