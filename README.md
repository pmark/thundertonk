# Thundertonk.com

Static Astro website for Thundertonk, a country rock / blues rock band. The site uses Astro v6, TypeScript, Tailwind v4, and local shadcn/ui-style primitives.

## Commands

```sh
pnpm install
pnpm dev
pnpm build
pnpm preview
pnpm pages:dev
pnpm cloudflare:preflight
```

## Cloudflare Pages Deployment

This site is intended for Cloudflare Pages Git integration. Use the reusable setup guide in `docs/cloudflare-pages-git-integration.md`.

The project settings for Cloudflare Pages are:

- Framework preset: `Astro`
- Production branch: `main`
- Build command: `pnpm build`
- Build output directory: `dist`
- Deploy command: leave blank

Before configuring Cloudflare or pushing a deploy, run:

```sh
pnpm cloudflare:preflight
```

## Editing Content

Most band content lives in typed data files:

- Band settings, tagline, email, socials, embeds, and form action: `src/data/site.ts`
- Band members: `src/data/members.ts`
- Releases: `src/data/releases.ts`
- Shows: `src/data/shows.ts`
- News items: `src/data/news.ts`

All current copy is placeholder content and should be replaced before launch.

## Images

Local placeholder images live in `public/images/` and are referenced with root-relative paths such as `/images/thundertonk-hero.png`.

Replace these files or update the image paths in the data files:

- Hero image: `public/images/thundertonk-hero.png`
- Member portraits: `public/images/member-*.png`
- Release covers: `public/images/release-*.png`

Use descriptive alt text when adding new image-driven components.

## Shows

Edit `src/data/shows.ts`. Dates use ISO format:

```ts
date: "2026-06-12"
```

Leave the `shows` array empty to display the built-in empty state on `/shows`.

## Releases

Edit `src/data/releases.ts`. Release cards are rendered on `/music` and support:

- `title`
- `type`
- `date`
- `cover`
- `description`
- `href`

Update `site.bandcampEmbedUrl` in `src/data/site.ts` to use the real Bandcamp iframe URL.

## News

Edit `src/data/news.ts`. The homepage displays the latest three items. Future blog/news detail pages can build from this file or migrate to Astro Content Collections later.

## Social Links

Edit `site.socials` in `src/data/site.ts`. Each link needs a `label` and `href`.

## Contact Form

The form on `/contact` is fully static. Set `site.formAction` in `src/data/site.ts` when a submission service is chosen.

Common options:

- Formspree: set `formAction` to the Formspree endpoint.
- Basin: set `formAction` to the Basin endpoint.
- Netlify Forms: keep the static form markup and add the Netlify attributes required by the deployment target.
- Cloudflare Workers: create a Worker endpoint and set `formAction` to that URL.

Until `formAction` is configured, the form renders as UI only and does not deliver messages.

## Optional Future Sections

Prepared but not built in this pass:

- Merch store: add data under `src/data/merch.ts`, images under `public/images/`, and a `/merch` route when commerce requirements are known.
- Blog/news: migrate `src/data/news.ts` to Astro Content Collections or add detail routes if long-form updates are needed.
