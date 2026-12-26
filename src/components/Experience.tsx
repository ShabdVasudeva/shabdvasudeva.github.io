import { DATA } from "@/data/portfolio";
import { GutterArt } from "./GutterArt";
import { Section, SectionHeading } from "./Section";

export function Experience() {
  return (
    <Section id="experience" art={<GutterArt variant="bracket" side="left" />}>
      <SectionHeading title="Experience" note="Work & community" />
      {DATA.experience.map((e) => (
        <article
          key={e.org}
          className="reveal grid gap-4 border-b border-outline-variant/30 px-2 py-8 hover:bg-primary-fixed/40 md:grid-cols-12 md:gap-gutter"
        >
          <span className="text-label-sm uppercase tracking-widest text-on-surface-variant md:col-span-2">{e.when}</span>
          <div className="md:col-span-4">
            <h3 className="font-serif text-2xl">{e.org}</h3>
            <p className="mt-1 text-sm text-on-surface-variant">{e.role}</p>
          </div>
          <p className="text-on-surface-variant md:col-span-6">{e.text}</p>
        </article>
      ))}
    </Section>
  );
}
