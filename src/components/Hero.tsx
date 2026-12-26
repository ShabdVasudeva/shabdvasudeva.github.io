import { DATA } from "@/data/portfolio";
import { asset } from "@/lib/config";
import { GutterArt } from "./GutterArt";
import { Icon } from "./Icons";
import { Section, Stat } from "./Section";

const button = "px-10 py-5 text-center text-label-sm uppercase tracking-widest";
const outline = `${button} border border-primary text-primary transition-colors hover:bg-primary hover:text-on-primary`;

export function Hero() {
  return (
    <Section
      border={false}
      padding="pb-section-padding-md pt-32"
      className="flex min-h-screen flex-col justify-center"
      art={
        <>
          <GutterArt variant="ticks" side="left" position="top-40" />
          <GutterArt variant="wave" side="right" position="top-52" />
        </>
      }
    >
      <div className="reveal md:w-5/6">
        <span className="mb-8 inline-flex items-center gap-2 border border-outline-variant/60 px-3 py-2 text-label-sm uppercase tracking-widest text-on-surface-variant">
          <i className="size-2 shrink-0 animate-pulse rounded-full bg-green-600" />
          {DATA.available}
        </span>
        <span className="mb-4 block text-label-sm uppercase tracking-widest text-on-surface-variant">{DATA.role}</span>
        <h1 className="font-serif text-display-lg-mobile text-primary md:text-display-lg">{DATA.name}</h1>
        <p className="mt-8 max-w-2xl text-body-lg text-on-surface-variant">{DATA.tagline}</p>
        <div className="mt-12 flex flex-col flex-wrap gap-4 sm:flex-row">
          <a className={`${button} bg-primary text-on-primary`} href="#work">
            View My Work
          </a>
          <a className={outline} href={asset(DATA.resume)} download>
            Download Resume
          </a>
          <a className={outline} href={`https://github.com/${DATA.github}`} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        </div>
      </div>

      <div className="reveal mt-16 grid grid-cols-1 border-l border-t border-outline-variant/30 sm:grid-cols-3">
        {DATA.stats.map((s) => (
          <Stat key={s.label} value={s.value} label={s.label} />
        ))}
      </div>

      <div className="reveal mt-16 flex flex-col items-start gap-4">
        <span className="text-label-sm uppercase tracking-widest text-on-surface-variant">Scroll to explore</span>
        <a className="animate-scroll" href="#stack" aria-label="Scroll down">
          <Icon name="down" className="size-8" />
        </a>
      </div>
    </Section>
  );
}
