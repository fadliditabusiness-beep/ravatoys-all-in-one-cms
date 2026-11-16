#!/usr/bin/env node
/*
 * Pulls the copy that lives in client components out of AllInOneAdmin and
 * writes it to lib/cms-data.json, which lib/data.ts imports synchronously.
 *
 * Catalogue content (products, blog, categories, testimonials, …) is NOT in
 * here: those are fetched at request time with ISR, exactly as before.
 *
 * Failing is deliberately soft — without --strict the build keeps the snapshot
 * that is already committed, so a CMS that is down never breaks a deploy.
 *
 *   node scripts/cms-pull.mjs            pull once
 *   node scripts/cms-pull.mjs --strict   exit 1 when the CMS is unreachable
 *   node scripts/cms-pull.mjs --watch    keep pulling (CMS_WATCH_INTERVAL, 10s)
 */
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = join(ROOT, "lib", "cms-data.json");

const STRICT = process.argv.includes("--strict");
const WATCH = process.argv.includes("--watch");

// Next only loads .env files for its own process; this script runs before it.
function loadEnv() {
  for (const file of [".env", ".env.local", `.env.${process.env.NODE_ENV ?? ""}`]) {
    const path = join(ROOT, file);
    if (!existsSync(path)) continue;
    for (const line of readFileSync(path, "utf8").split(/\r?\n/)) {
      const match = /^\s*([\w.-]+)\s*=\s*(.*)?\s*$/.exec(line);
      if (!match || line.trimStart().startsWith("#")) continue;
      const key = match[1];
      let value = (match[2] ?? "").trim();
      if (/^(['"]).*\1$/.test(value)) value = value.slice(1, -1);
      if (process.env[key] === undefined) process.env[key] = value;
    }
  }
}

loadEnv();

const API = (process.env.CMS_API_URL ?? "http://127.0.0.1:8000").replace(/\/+$/, "");
const SITE = process.env.CMS_SITE ?? "rava";
const TOKEN = process.env.CMS_API_TOKEN ?? "";

/** Drops empty values so lib/cms.ts falls back to the literal in data.ts. */
function clean(value) {
  if (Array.isArray(value)) {
    const items = value.map(clean).filter((item) => item !== undefined);
    return items.length ? items : undefined;
  }
  if (value && typeof value === "object") {
    const out = {};
    for (const [key, raw] of Object.entries(value)) {
      const cleaned = clean(raw);
      if (cleaned !== undefined) out[key] = cleaned;
    }
    return Object.keys(out).length ? out : undefined;
  }
  if (value === null || value === "") return undefined;
  return value;
}

/** "5|92" -> { stars: 5, percent: 92 } */
function parseBreakdown(lines) {
  if (!Array.isArray(lines)) return undefined;
  const rows = lines
    .map((line) => String(line).split("|").map((part) => part.trim()))
    .filter((parts) => parts.length === 2)
    .map(([stars, percent]) => ({ stars: Number(stars), percent: Number(percent) }))
    .filter((row) => Number.isFinite(row.stars) && Number.isFinite(row.percent));
  return rows.length ? rows : undefined;
}

function shape(snapshot) {
  const settings = snapshot.settings ?? {};
  const menus = snapshot.menus ?? {};
  const group = (name) => settings[name] ?? {};

  const site = group("site");
  const footer = group("footer");
  const defaults = group("productDefaults");

  return clean({
    siteConfig: {
      name: site.name,
      tagline: site.tagline,
      logo: site.logo,
      url: site.url,
      whatsappNumber: site.whatsappNumber,
      announcements: group("announcements").items,
    },
    navLinks: menus.main,
    hero: group("hero"),
    collectionHero: group("collectionHero"),
    sortOptions: group("catalog").sortOptions,
    ratingBreakdown: parseBreakdown(group("catalog").ratingBreakdown),
    productDetail: {
      category: defaults.category,
      ageRange: defaults.ageRange,
      rating: defaults.rating === undefined ? undefined : Number(defaults.rating),
      reviewCount: defaults.reviewCount === undefined ? undefined : Number(defaults.reviewCount),
    },
    footer: {
      about: footer.about,
      socialTitle: footer.socialTitle,
      socialText: footer.socialText,
      exploreTitle: footer.exploreTitle,
      supportTitle: footer.supportTitle,
      exploreLinks: menus.explore,
      supportLinks: menus.support,
    },
    social: group("social"),
    productReviews: (snapshot.reviews ?? []).map((review) => ({
      name: review.name,
      rating: review.rating,
      timeAgo: review.timeAgo,
      quote: review.quote,
    })),
    productFaqs: (snapshot.productFaqs ?? []).map((faq) => ({
      question: faq.question,
      answer: faq.answer,
    })),
  });
}

async function pull() {
  const url = `${API}/api/shop/${encodeURIComponent(SITE)}/snapshot`;
  const res = await fetch(url, {
    headers: TOKEN ? { Accept: "application/json", "X-CMS-TOKEN": TOKEN } : { Accept: "application/json" },
  });

  if (!res.ok) throw new Error(`${url} -> HTTP ${res.status}`);

  const body = await res.json();
  const next = JSON.stringify(shape(body.data ?? {}), null, 2) + "\n";
  const current = existsSync(OUT) ? readFileSync(OUT, "utf8") : "";

  if (next === current) return false;

  writeFileSync(OUT, next);
  return true;
}

async function once() {
  try {
    const changed = await pull();
    console.log(changed ? `cms-pull: lib/cms-data.json updated from ${API}` : "cms-pull: no change");
    return true;
  } catch (error) {
    const message = `cms-pull: ${error.message}`;
    if (STRICT) {
      console.error(message);
      process.exit(1);
    }
    console.warn(`${message} — keeping the committed snapshot`);
    return false;
  }
}

if (WATCH) {
  const interval = Number(process.env.CMS_WATCH_INTERVAL ?? 10) * 1000;
  console.log(`cms-pull: watching ${API} every ${interval / 1000}s`);
  await once();
  setInterval(once, interval);
} else {
  await once();
}
