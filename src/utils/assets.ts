const base = import.meta.env.BASE_URL;

/** Resolve a file from `public/` against Vite's configured base path. */
export function asset(path: string) {
  return `${base}${path.replace(/^\/+/, '')}`;
}
