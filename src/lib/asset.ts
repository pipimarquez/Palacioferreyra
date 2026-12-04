/** Public file URL. Includes the GitHub Pages base path when the site is published. */
export function asset(path: string) {
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`;
}
