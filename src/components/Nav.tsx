"use client";

import { useEffect, useState } from "react";
import { DATA } from "@/data/portfolio";
import { Icon } from "./Icons";
import { ThemeToggle } from "./ThemeToggle";

export function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const [progress, setProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const height = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(height > 0 ? (y / height) * 100 : 0);
      setScrolled(y > 50);
      const current = DATA.nav.find(([, hash]) => {
        const el = document.querySelector<HTMLElement>(hash);
        return el && el.offsetTop - 140 <= y && y < el.offsetTop + el.offsetHeight - 140;
      });
      setActive(current?.[1] ?? "");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = DATA.nav.map(([label, hash]) => (
    <a
      key={hash}
      href={hash}
      onClick={() => setOpen(false)}
      className={`nav-link-hover w-fit whitespace-nowrap pb-1 text-label-sm uppercase tracking-widest text-on-surface-variant ${active === hash ? "on" : ""}`}
    >
      {label}
    </a>
  ));

  return (
    <>
      <div className="fixed left-0 top-0 z-[60] h-0.5 bg-primary" style={{ width: `${progress}%` }} />
      <nav
        className={`fixed top-0 z-50 w-full border-b border-outline-variant/30 bg-surface/90 backdrop-blur-md ${scrolled ? "shadow-sm" : ""}`}
      >
        <div className="mx-auto flex max-w-container-max items-center justify-between px-margin-mobile py-6 md:px-section-padding-md">
          <a className="font-serif text-headline-md font-bold tracking-tighter text-primary" href="#top">
            SV
          </a>
          <div className="hidden items-center gap-6 lg:flex xl:gap-10">{links}</div>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <a
              className="hidden bg-primary px-8 py-3 text-label-sm uppercase tracking-widest text-on-primary transition-transform active:scale-95 sm:block"
              href="#contact"
            >
              Let&apos;s Talk
            </a>
            <button
              type="button"
              className="p-2 lg:hidden"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              <Icon name={open ? "close" : "menu"} />
            </button>
          </div>
        </div>
        {open && (
          <div
            id="mobile-menu"
            className="flex flex-col gap-4 border-t border-outline-variant/30 bg-surface px-margin-mobile py-4 lg:hidden"
          >
            {links}
          </div>
        )}
      </nav>
    </>
  );
}
