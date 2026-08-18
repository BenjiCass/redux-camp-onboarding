# Deploying to GitHub Pages

Everything on this side is done: the repo is initialised, committed on `main`, the
Actions workflow is in place, and the subpath build is verified. The only steps left
need your GitHub credentials, which aren't available on this machine — no `gh` CLI,
no SSH key, no credential helper.

Run these from `packing-challenge/`.

## 1. Create the repo and push

```bash
gh repo create BenjiCass/redux-camp-onboarding --public --source=. --remote=origin --push
```

No `gh`? Create `redux-camp-onboarding` as a **public** repo at github.com/new — no README,
no .gitignore, no licence, since the commit already has them — then:

```bash
git remote add origin https://github.com/BenjiCass/redux-camp-onboarding.git
git push -u origin main
```

## 2. Turn on Pages

**Settings → Pages → Source → GitHub Actions.** One-time, and the deploy fails without it.

```bash
gh api -X POST repos/BenjiCass/redux-camp-onboarding/pages -f build_type=workflow
```

## 3. Watch the run

```bash
gh run watch
```

## Live URL

```
https://benjicass.github.io/redux-camp-onboarding/
```

## Verify at that URL, not localhost

1. Postcard loads with the hike photo and stamp
2. Both rounds playable — drag four correct items, decoys bounce with their own copy,
   Round 2 postcard follows with the suitcase reset
3. Checklist shows four sections (6 / 1 / 2 / 1), enter a name, download the PDF, open it
4. Fonts are Inter, not a system fallback — check the postcard body and checklist headings

If the page is blank, open DevTools and look for 404s on `/assets/…`. That means `base`
in `vite.config.js` and the repo name have diverged.

## Why `base` alone isn't enough

`vite.config.js` sets `base: '/redux-camp-onboarding/'`, which fixes the paths Vite can
see at build time — the script and stylesheet tags in `index.html`, CSS `url()`, and
anything imported.

It does **not** touch runtime string literals. Paths like `/assets/items/tent_default.png`
live in `items.js`, `copy.js` and `buildChecklistPdf.js` as plain strings, and Vite has no
way to know they're URLs. On a project Pages site they'd keep pointing at the domain root
and 404 — the app would load, then render with no images, no backgrounds, and a PDF
download that throws on the font fetch.

They're routed through `src/data/assetUrl.js`, which prefixes `import.meta.env.BASE_URL`.
Add a new `public/` asset and reference it the same way.

## Verified before pushing

Built with the real base, served from a `/redux-camp-onboarding/` subpath locally, and
checked end to end: index and all asset classes 200 (the same paths 404 at the domain
root, which is the point), both rounds played through, four-section checklist, PDF
generated at 17,447 bytes with both Inter TTFs fetched 200 from the subpath.

## Deploy method

Actions-native Pages deploy (`upload-pages-artifact` + `deploy-pages`) rather than
pushing a `gh-pages` branch: no build output committed, no second branch to keep in
sync, and deployments appear in the Environments tab with rollback history.
