/**
 * Resolves a path in `public/` against the deployment base.
 *
 * Vite rewrites asset references it can see — HTML attributes, CSS `url()`,
 * imported modules — but a root-absolute path written as a plain string in
 * JavaScript (`'/img/hero-1.jpg'`) is opaque to the bundler and ships
 * unchanged. At the domain root that is fine; served from a sub-path such as
 * a GitHub Pages project site, every one of those requests misses.
 *
 * `import.meta.env.BASE_URL` is Vite's `base`, always with a trailing slash,
 * so pass the path without a leading one: asset('img/hero-1.jpg').
 */
export function asset(path: string): string {
  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`
}
