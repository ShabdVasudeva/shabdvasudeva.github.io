"use client";

import { Icon } from "./Icons";

export function ThemeToggle() {
  // The DOM attribute is the source of truth, so there is no state to mismatch.
  const toggle = () => {
    const root = document.documentElement;
    const theme = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = theme;
    try {
      localStorage.setItem("theme", theme);
    } catch {
      /* private mode */
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      className="border border-outline-variant/60 p-2 text-on-surface-variant transition-colors hover:text-primary"
      aria-label="Toggle light or dark theme"
      title="Toggle light or dark theme"
    >
      <span className="only-dark">
        <Icon name="sun" className="block size-5" />
      </span>
      <span className="only-light">
        <Icon name="moon" className="block size-5" />
      </span>
    </button>
  );
}
