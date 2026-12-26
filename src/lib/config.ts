export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Full public URL of the site, including any base path, without a trailing slash. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://shabdvasudeva.github.io").replace(/\/+$/, "");

/** Prefix a file in public/ with the base path. */
export const asset = (path: string) => `${BASE_PATH}/${path.replace(/^\.?\//, "")}`;
