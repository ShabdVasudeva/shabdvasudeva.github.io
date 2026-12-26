import { DATA } from "@/data/portfolio";
import { Icon } from "./Icons";

export function Footer() {
  return (
    <footer className="w-full border-t border-outline-variant/30 bg-footer text-on-footer">
      <div className="mx-auto flex w-full max-w-container-max flex-col items-start justify-between gap-gutter px-margin-mobile py-section-padding-md md:flex-row md:items-end md:px-section-padding-md">
        <div className="flex flex-col gap-8">
          <span className="font-serif text-headline-lg leading-none">SHABD</span>
          <p className="max-w-xs text-body-md text-on-footer/70">{DATA.footer}</p>
        </div>
        <div className="flex flex-col items-start gap-12 md:flex-row md:items-end md:gap-24">
          {["Follow", "Code"].map((group) => (
            <div key={group} className="flex flex-col gap-4">
              <span className="text-label-sm uppercase tracking-widest text-on-footer/50">{group}</span>
              <div className="flex flex-col gap-2">
                {DATA.socials
                  .filter((s) => s.group === group)
                  .map((s) => (
                    <a
                      key={s.url}
                      className="text-on-footer/75 underline transition-colors hover:text-secondary-fixed"
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {s.name}
                    </a>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="mx-auto flex max-w-container-max items-center justify-between border-t border-on-footer/10 px-margin-mobile py-8 md:px-section-padding-md">
        {/* The year is fixed at build time and refreshed by each deploy. */}
        <span className="text-body-md text-on-footer/50">
          © {new Date().getFullYear()} {DATA.name}. Built with precision.
        </span>
        <a className="text-on-footer/50 transition-colors hover:text-on-footer" href="#top" aria-label="Back to top">
          <Icon name="up" />
        </a>
      </div>
    </footer>
  );
}
