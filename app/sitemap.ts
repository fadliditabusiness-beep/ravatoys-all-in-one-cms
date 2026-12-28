import type { MetadataRoute } from "next";
import { getAllProductSlugs, getAllBlogSlugs, siteConfig } from "@/lib/data";

const staticRoutes = [
  "/",
  "/products",
  "/blog",
  "/faq",
  "/contact",
  "/terms",
  "/privacy",
  "/data-deletion",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: new Date(),
  }));

  try {
    const productSlugs = await getAllProductSlugs();
    entries.push(
      ...productSlugs.map((slug) => ({
        url: `${siteConfig.url}/products/${slug}`,
        lastModified: new Date(),
      })),
    );
  } catch {
    // Backend unreachable — ship the sitemap with what we have.
  }

  try {
    const blogSlugs = await getAllBlogSlugs();
    entries.push(
      ...blogSlugs.map((slug) => ({
        url: `${siteConfig.url}/blog/${slug}`,
        lastModified: new Date(),
      })),
    );
  } catch {
    // Backend unreachable — ship the sitemap with what we have.
  }

  return entries;
}
