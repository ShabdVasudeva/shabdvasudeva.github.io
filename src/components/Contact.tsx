import { DATA } from "@/data/portfolio";
import { CopyEmail } from "./CopyEmail";
import { GutterArt } from "./GutterArt";
import { Icon } from "./Icons";
import { Section } from "./Section";

export function Contact() {
  return (
    <Section
      id="contact"
      padding="py-section-padding-lg"
      className="text-center"
      art={
        <>
          <GutterArt variant="bracket" side="left" position="top-1/3" />
          <GutterArt variant="bracket" side="right" position="top-1/3" />
        </>
      }
    >
      <span className="reveal mb-8 inline-block">
        <Icon name="at" className="size-12" />
      </span>
      <h2 className="reveal mb-12 font-serif text-display-lg-mobile text-primary md:text-display-lg">
        Let&apos;s build <span className="font-normal italic">robust</span> systems together.
      </h2>
      <div className="reveal flex flex-col items-center justify-center gap-6 md:flex-row">
        <a
          className="bg-primary px-12 py-6 text-label-sm uppercase tracking-widest text-on-primary transition-opacity hover:opacity-85"
          href={`mailto:${DATA.email}`}
        >
          Email Shabd
        </a>
        <CopyEmail email={DATA.email} />
      </div>
    </Section>
  );
}
