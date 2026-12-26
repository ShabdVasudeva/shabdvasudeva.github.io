import { APW } from "@/data/apw";
import { GitRanksBadge } from "./GitRanksBadge";
import { GutterArt } from "./GutterArt";
import { Icon } from "./Icons";
import { Section, SectionHeading } from "./Section";

const link =
  "inline-flex w-fit items-center gap-2 border-b border-primary pb-1 text-label-sm uppercase tracking-widest";

export function ApwLabs() {
  return (
    <Section id="apw-labs" art={<GutterArt variant="wave" side="right" />}>
      <SectionHeading title="APW Labs" note={`Founder & Executive · ${APW.handle}`} />
      <div className="grid grid-cols-1 border-l border-t border-outline-variant/30 lg:grid-cols-12">
        <div className="corner reveal flex flex-col justify-between gap-8 border-b border-r border-outline-variant/30 p-10 md:p-12 lg:col-span-5">
          <div>
            <h3 className="mb-4 font-serif text-headline-md">Open source. No limits.</h3>
            <p className="text-on-surface-variant">{APW.intro}</p>
          </div>
          <div className="flex flex-wrap gap-6">
            {[
              ["Visit site", APW.site],
              ["GitHub", APW.github],
              ["Telegram", APW.discussion],
            ].map(([label, href]) => (
              <a key={href} className={link} href={href} target="_blank" rel="noopener noreferrer">
                {label} <Icon name="right" className="size-4" />
              </a>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:col-span-7">
          {APW.domains.map((d, i) => (
            <div
              key={d.title}
              className="corner reveal flex min-h-[180px] flex-col justify-between gap-6 border-b border-r border-outline-variant/30 p-8 hover:bg-primary-fixed"
            >
              <div className="flex justify-between gap-4 text-label-sm uppercase tracking-widest text-on-surface-variant">
                <span>{String(i + 1).padStart(2, "0")}</span>
                <span>{d.status}</span>
              </div>
              <div>
                <h3 className="mb-2 font-serif text-2xl">{d.title}</h3>
                <p className="text-sm text-on-surface-variant">{d.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="reveal mt-8">
        <GitRanksBadge
          path="org/APW-Labs/org-card.svg"
          href="https://gitranks.com/org/APW-Labs"
          label="APW Labs on GitRanks"
        />
      </div>
    </Section>
  );
}
