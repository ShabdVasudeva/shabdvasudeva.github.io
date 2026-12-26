import { DATA } from "@/data/portfolio";
import { GutterArt } from "./GutterArt";
import { Icon } from "./Icons";
import { Section } from "./Section";
import { TechLogo } from "./TechLogo";

export function Stack() {
  return (
    <Section id="stack" art={<GutterArt variant="dots" side="right" />}>
      <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <h2 className="reveal font-serif text-headline-lg">Technical Arsenal</h2>
        <p className="reveal max-w-sm text-body-md text-on-surface-variant">
          Languages and tools I build with, from Android apps to low-level systems.
        </p>
      </div>

      <div className="reveal mb-12 grid grid-cols-3 border-l border-t border-outline-variant/30 lg:grid-cols-9">
        {DATA.languages.map((l) => (
          <div
            key={l.name}
            className="logo-cell flex flex-col items-center gap-3 border-b border-r border-outline-variant/30 px-2 py-5 transition-colors hover:bg-surface-variant"
          >
            <TechLogo name={l.name} icon={l.icon} size={44} />
            <span className="text-label-sm uppercase tracking-widest text-on-surface-variant">{l.name}</span>
          </div>
        ))}
      </div>

      <div className="reveal grid grid-cols-1 border-l border-t border-outline-variant/30 md:grid-cols-2 lg:grid-cols-4">
        {DATA.skills.map((group) => (
          <div
            key={group.title}
            className="corner group flex flex-col gap-8 border-b border-r border-outline-variant/30 p-10 transition-colors duration-500 hover:bg-surface-variant"
          >
            <Icon
              name={group.icon}
              className="size-9 text-primary transition-transform duration-300 group-hover:scale-110"
            />
            <div>
              <h3 className="mb-4 border-b border-outline-variant/30 pb-2 text-label-sm uppercase tracking-widest text-on-surface-variant">
                {group.title}
              </h3>
              <ul className="flex flex-col gap-3 text-primary">
                {group.items.map((item) => (
                  <li key={item.name} className="item flex items-center gap-3">
                    <TechLogo name={item.name} icon={item.icon} size={20} />
                    <span>{item.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
