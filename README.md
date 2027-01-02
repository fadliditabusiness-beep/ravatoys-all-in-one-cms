# RAVA Toys — storefront on AllInOneAdmin

Copy of `rava-nextjs`, wired to the **AllInOneAdmin** CMS
(`~/Work/AllInOneAdmin`) instead of `rava-nextjs-be`. The pages, components and
styling are unchanged; only where the content comes from is different.

Runs on **port 3100**, so it can sit next to the original storefront on 3000.

## Where content comes from

| Content | How it arrives | Editable in |
|---|---|---|
| Products, categories, blog, testimonials, trust bar, keunggulan, FAQ | fetched from the API at request time, cached by ISR (`NEXT_PUBLIC_REVALIDATE_SECONDS`, default 60s) | RAVA Toys → Produk / Kategori / Blog / … |
| Site name, logo, WhatsApp number, announcement bar, hero copy, catalogue hero, sort options, rating breakdown, footer, social links, nav | build-time snapshot in `lib/cms-data.json`, written by `yarn cms:pull` | RAVA Toys → Pengaturan and Menu / Navigasi |

The split exists because the second group is rendered by client components,
which cannot await a fetch. Everything in it falls back to the literal that
shipped with the site, so the storefront still builds and renders with no CMS
reachable and with an empty snapshot.

`/blog` shows three kinds of posts, with a filter: articles written in the CMS
(Blog), and videos and picture posts that AI Media Company HQ sends to the CMS
(Video & Postingan). All come from `/api/shop/rava/blog`; `type` tells them apart.

The legal pages (`/terms`, `/privacy`, `/data-deletion`) are not in the CMS:
their text lives in `lib/legal.ts`. Bump `LEGAL_UPDATED_AT` when it changes, and
revisit the privacy text when adding analytics, accounts or online payment.

## Setup

```bash
cp .env.example .env.local     # already done in this checkout
yarn install
yarn dev                       # checks the CMS, pulls the snapshot, next dev on :3100
```

`yarn dev` runs `scripts/ensure-cms.mjs` first. If the CMS does not answer on
`CMS_API_URL`, and that URL is local, it starts Docker Desktop and
`docker compose up -d` in `CMS_DIR` (default `~/Work/AllInOneAdmin`), then waits
for the feed — roughly 10s when the containers already exist. A remote CMS is
only reported as unreachable, never started.

Admin: http://localhost:8000/admin/rava/rava-products

Skip the check with `yarn dev:offline` or `CMS_SKIP_CHECK=1`.

## Environment

| Variable | Default | Purpose |
|---|---|---|
| `NEXT_PUBLIC_API_URL` | `http://127.0.0.1:8000/api/shop/rava` | catalogue feed |
| `NEXT_PUBLIC_REVALIDATE_SECONDS` | `60` | ISR window |
| `NEXT_PUBLIC_SITE_URL` | `http://localhost:3100` | canonical URLs, sitemap |
| `CMS_API_URL` | `http://127.0.0.1:8000` | CMS root for `cms:pull` |
| `CMS_SITE` | `rava` | site slug inside the CMS |
| `CMS_API_TOKEN` | empty | only when the CMS sets `CMS_API_TOKEN` |
| `CMS_DIR` | `~/Work/AllInOneAdmin` | compose project `ensure-cms` starts |
| `CMS_SKIP_CHECK` | unset | `1` skips the CMS check in `yarn dev` |

For a deployed build, point `NEXT_PUBLIC_API_URL` and `CMS_API_URL` at the
public CMS host.

## Scripts

| Command | Does |
|---|---|
| `yarn dev` | check/start the CMS, pull snapshot, then `next dev -p 3100` |
| `yarn dev:offline` | `next dev -p 3100` without touching the CMS |
| `yarn cms:ensure` | only the CMS check/start |
| `yarn build` | pull snapshot, then `next build` |
| `yarn start` | serve the build on :3100 |
| `yarn cms:pull` | refresh `lib/cms-data.json` once |
| `yarn cms:pull:strict` | same, but exit 1 when the CMS is unreachable — use in CI |
| `yarn cms:watch` | keep pulling every `CMS_WATCH_INTERVAL` seconds (default 10) |
| `yarn typecheck` | `tsc --noEmit` |

`lib/cms-data.json` is committed on purpose: a build never depends on the CMS
being up, it only gets fresher content when it is.

## API this app speaks

Served by `App\Http\Controllers\Api\ShopController` in AllInOneAdmin, under
`/api/shop/{site}`. The payload is key-for-key the same as the old
`rava-nextjs-be` API, which is why no page or component had to change.

```
GET /api/shop/rava/products          GET /api/shop/rava/products/{slug}
GET /api/shop/rava/blog?published=1  GET /api/shop/rava/blog/{slug}
GET /api/shop/rava/categories        GET /api/shop/rava/features
GET /api/shop/rava/testimonials      GET /api/shop/rava/trust-stats
GET /api/shop/rava/faqs              GET /api/shop/rava/reviews
GET /api/shop/rava/snapshot          # what cms:pull reads
```

## What changed against `rava-nextjs`

- `lib/cms.ts`, `lib/cms-data.json`, `scripts/cms-pull.mjs`,
  `scripts/ensure-cms.mjs`, `.nvmrc` — new.
- `lib/data.ts` — the static constants are wrapped in `fromCms(...)`, with the
  old literal as the fallback. New exports: `hero`, `footerContent`, `socialUrls`.
- `components/organisms/HeroSection.tsx`, `components/organisms/Footer.tsx`,
  `components/molecules/SocialLinks.tsx` — read their copy from `lib/data`
  instead of hardcoding it.
- `package.json` — port 3100, CMS scripts.
- `next.config.mjs` — image host points at the CMS, uploads live under
  `/uploads/**` rather than `/storage/**`.
- `Dockerfile` — passes `CMS_*` at build time, serves on 3100.

- `/terms`, `/privacy`, `/data-deletion` — new pages, linked from the footer,
  checkout and contact form.

Nothing else was touched.
