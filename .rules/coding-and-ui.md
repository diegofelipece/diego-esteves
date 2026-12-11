# Coding and UI rules

## Application and architecture

- Use TypeScript for project-owned code. The site is a React portfolio built
  with Vite and React Router Framework Mode.
- Use Node.js 26 as configured by `.nvmrc` and CI for project commands.
- Preserve the static architecture: routing is pre-rendered with `ssr: false`,
  and the public site has no runtime server. Do not add a server or depend on
  SPA rewrites.
- Keep existing module, component, style, and test conventions. Prefer focused
  changes and preserve type safety, explicit errors, and accessible behavior.
- Keep public assets and browser-history URLs compatible with both the
  GitHub Pages repository prefix and the production-domain root. Use
  `sitePath()` from `utils/sitePath.ts` for public assets and raw browser URLs.
- `SITE_BASE_PATH` configures Vite assets, the router basename, pre-rendering,
  and Sass fonts. Do not include the basename a second time in router
  navigation paths.
- Validate builds with both an empty base path and the
  `/<repository-name>` prefix. Static output must include the root `404.html`
  and `.nojekyll`; do not substitute an Apache rewrite or server configuration.
- Keep dependencies in the existing lockfile. Do not adopt prereleases or
  change major dependencies without an approved scope.

## Portfolio content

- Keep editable project, About, homepage, and profile content in `content/`.
- Preserve existing project slugs and filenames. The validated JSON catalog
  controls listings and pre-rendered routes; published projects sort by numeric
  `order`, then slug, and adding a project must not require application-code
  changes.
- Never put executable JSX or raw HTML in CMS fields. Preserve the restrictions
  defined by `content/schema.ts` and validated by `content/read.ts`.
- Keep the single public profile and birth-date source in
  `content/profile/diego-esteves.json`. Preserve the serialized build snapshot
  for the initial render and visitor-local date behavior after hydration.
- Use descriptive alternative text for meaningful images and empty text for
  decoration. Do not move or delete assets referenced by validated content,
  including withdrawn projects.
- Derive the Pages base path from the repository name until the
  `PAGES_CUSTOM_DOMAIN` Actions variable is set to `diegoesteves.ink`; only then
  use production-root URLs and add `CNAME`.
