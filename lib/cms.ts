import cmsData from "./cms-data.json";

/*
 * Build-time copy from AllInOneAdmin.
 *
 * Client components (header, footer, hero, announcement bar, reviews) cannot
 * await a fetch, so the copy they render is pulled into lib/cms-data.json by
 * `yarn cms:pull` and read synchronously here. Catalogue data still comes from
 * the API at request time with ISR.
 *
 * Everything falls back to the literal that shipped with the site, so the
 * storefront keeps working with no CMS reachable and with an empty snapshot.
 */
const data = cmsData as Record<string, unknown>;

type Plain = Record<string, unknown>;

const isPlainObject = (value: unknown): value is Plain =>
  typeof value === "object" && value !== null && !Array.isArray(value);

export function fromCms<T>(key: string, fallback: T): T {
  const value = data[key];

  if (value === undefined || value === null) return fallback;

  // An empty list means "nothing configured", not "render nothing".
  if (Array.isArray(value)) return (value.length > 0 ? value : fallback) as T;

  // Objects merge key by key, so one filled field doesn't blank its siblings.
  if (isPlainObject(value) && isPlainObject(fallback)) {
    return { ...fallback, ...value } as T;
  }

  return value as T;
}
