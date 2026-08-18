/**
 * Resolve a `public/` asset against the app's base path.
 *
 * Necessary because Vite's `base` only rewrites paths it can see at build
 * time — imports, CSS `url()`, and `index.html`. Runtime string literals like
 * '/assets/items/tent_default.png' are invisible to it and would keep pointing
 * at the domain root. On a project Pages site served from
 * /redux-camp-onboarding/ that means every image, font and background 404s:
 * the classic "deployed fine, renders blank" failure.
 *
 * `import.meta.env.BASE_URL` is '/' in dev and '/redux-camp-onboarding/' in a
 * production build, and always carries a trailing slash, so the leading slash
 * is stripped from the path before joining.
 */
export const assetUrl = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`
