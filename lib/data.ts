import type {
  AccordionItemData,
  BlogPost,
  Category,
  CollectionProduct,
  Feature,
  Testimonial,
  TrendingProduct,
  FaqItem,
  RelatedProduct,
  ProductDetailData,
  Marketplace,
  ProductMarketplacePricing,
} from "./types";
import { apiGet, apiGetOrNull } from "./api";
import { fromCms } from "./cms";

export const siteConfig = {
  ...fromCms("siteConfig", {
    name: "RAVA Toys",
    tagline: "Belajar Seru Melalui Bermain",
    logo: "/assets/images/logo.png",
    url: "http://localhost:3000",
    whatsappNumber: "6282298948991",
    announcements: [
      "Gratis Ongkir | Koleksi Terbaru | Produk Terlaris",
      "Bahan Aman | Ramah Lingkungan | Mainan Edukatif Bersertifikat",
      "Produk Coding Terbaru Telah Hadir | Stok Terbatas",
    ],
  }),
  // The deployed hostname is a property of the deployment, not of the content,
  // so the env var still wins over whatever the CMS has recorded.
  ...(process.env.NEXT_PUBLIC_SITE_URL
    ? { url: process.env.NEXT_PUBLIC_SITE_URL }
    : {}),
};

// Schema.org structured data requires absolute URLs; local asset paths are
// site-relative (e.g. "/assets/..."), while uploaded backend images are
// already absolute (e.g. "http://.../storage/...") — only prefix the former.
export function absoluteUrl(path: string): string {
  return path.startsWith("http") ? path : `${siteConfig.url}${path}`;
}

export const navLinks = fromCms("navLinks", [
  { label: "Beranda", href: "/" },
  { label: "Produk", href: "/products" },
  { label: "Blog", href: "/blog" },
  { label: "FAQ", href: "/faq" },
  { label: "Kontak", href: "/contact" },
]);

// Homepage hero: image plus the copy that sits next to it.
export const hero = fromCms("hero", {
  eyebrow: "Learning Through Play",
  titleLine1: "Explore",
  titleLine2: "Through Play",
  description:
    "Membantu anak belajar melalui permainan yang menyenangkan. Rangkaian sensory play, busy book, flashcard, dan aktivitas edukatif yang dirancang untuk mendukung tumbuh kembang anak usia 2–8 tahun.",
  ctaLabel: "Lihat Koleksi",
  ctaHref: "/products",
  image: "/assets/images/hero-home.png",
  imageAlt: "Child playing with RAVA educational toys",
});

export const heroImage = hero.image;

export const footerContent = fromCms("footer", {
  about:
    "RAVA Toys menghadirkan mainan edukatif, sensory play, dan buku aktivitas yang membantu anak belajar, berkreasi, dan berkembang melalui pengalaman bermain yang menyenangkan.",
  socialTitle: "Ikuti Kami",
  socialText:
    "Ikuti kami untuk mendapatkan inspirasi bermain, tips tumbuh kembang, dan informasi produk terbaru.",
  exploreTitle: "Explore",
  supportTitle: "Support",
  exploreLinks: [
    { label: "Home", href: "/" },
    { label: "Products", href: "/products" },
    { label: "Blog", href: "/blog" },
    { label: "Testimonials", href: "/#testimonials" },
  ],
  supportLinks: [
    { label: "FAQ", href: "/faq" },
    { label: "Contact", href: "/contact" },
  ],
});

export const socialUrls = fromCms("social", {
  instagram: "#",
  tiktok: "#",
  shopee: "#",
});

// Product Listing (Collections) page — hero copy above the filter bar
export const collectionHero = fromCms("collectionHero", {
  breadcrumb: ["Beranda", "Katalog"],
  title: "Semua Produk",
  description:
    "Temukan berbagai mainan edukatif, sensory play, flashcard, buku aktivitas, dan media belajar yang dirancang untuk mendukung tumbuh kembang anak melalui pengalaman bermain yang menyenangkan.",
});

export const sortOptions = fromCms("sortOptions", [
  "Terbaru",
  "Terpopuler",
  "Harga: Rendah ke Tinggi",
  "Harga: Tinggi ke Rendah",
]);

export const ratingBreakdown = fromCms("ratingBreakdown", [
  { stars: 5, percent: 92 },
  { stars: 4, percent: 6 },
  { stars: 3, percent: 2 },
]);

// Fallback content used only when a product is missing a field the backend
// hasn't been given yet (e.g. a product with no accordion rows).
export const productDetail = {
  ...fromCms("productDetail", {
    category: "Mainan Edukatif",
    ageRange: "Umur 3+",
    rating: 4.8,
    reviewCount: 0,
  }),
  thumbnails: [] as string[],
};

const productAccordionFallback: AccordionItemData[] = [
  {
    icon: "eco",
    title: "Manfaat",
    defaultOpen: true,
    content:
      "Dirancang untuk mendukung aktivitas belajar sambil bermain yang aman dan menyenangkan.",
  },
];

// Legacy demo content shown on the product detail page's reviews/FAQ
// sections — not tied to a specific product in the backend.
export const productReviews = fromCms("productReviews", [
  {
    name: "Sarah M.",
    rating: 5,
    timeAgo: "2 minggu yang lalu",
    quote:
      "The quality of the wood is exceptional. Unlike cheaper blocks, these have a weight and texture that feels truly premium. My 4-year-old hasn't stopped building 'castles' for days.",
  },
  {
    name: "David L.",
    rating: 5,
    timeAgo: "1 bulan yang lalu",
    quote:
      "As an architect myself, I appreciate the precision of these cuts. They balance perfectly. It's beautiful enough to leave out on the coffee table!",
  },
  {
    name: "Elena R.",
    rating: 4,
    timeAgo: "2 bulan yang lalu",
    quote:
      "Love the sustainability aspect. The storage bag is a nice touch too. Only wish they came in even bigger sets!",
  },
]);

export const productFaqs: FaqItem[] = fromCms("productFaqs", [
  {
    question: "How do I clean the wooden blocks?",
    answer:
      "Simply wipe with a slightly damp, lint-free cloth. Avoid soaking in water or using harsh detergents, as this can raise the wood grain or damage the non-toxic finish. For a deeper clean, a mild solution of water and white vinegar can be used.",
  },
  {
    question: "Are the paints safe if my child chews on them?",
    answer:
      "Yes! We use only water-based, non-toxic tints and food-grade linseed oil. Our products are rigorously tested and certified BPA-free and lead-free, ensuring they are completely safe for mouthing.",
  },
  {
    question: "Is the wood prone to splintering?",
    answer:
      "We use solid, kiln-dried beechwood which is known for its high density and resistance to splintering. Every block undergoes a multi-stage sanding process to ensure all edges and corners are perfectly smooth.",
  },
]);

// Topic tags inferred from slug/name keywords, layered on top of category +
// ribbon/featured/trending flags so every product gets a tag list without
// having to hand-author one per entry.
const TOPIC_TAG_RULES: Array<{ match: RegExp; tag: string }> = [
  {
    match: /angka|number|penjumlahan|pengurangan|perkalian|pembagian/,
    tag: "Berhitung",
  },
  { match: /huruf|alfabet|alphabet/, tag: "Pengenalan Huruf" },
  { match: /hewan|animal/, tag: "Mengenal Hewan" },
  { match: /buah|fruit/, tag: "Mengenal Buah" },
  { match: /laut|ocean/, tag: "Biota Laut" },
  { match: /bentuk|shape/, tag: "Mengenal Bentuk" },
  { match: /warna|color|mewarnai|coloring/, tag: "Kreativitas Warna" },
  { match: /tracing|jiplak/, tag: "Motorik Halus" },
  { match: /jadwal-pelajaran|schedule/, tag: "Jadwal Belajar" },
  { match: /day-of-the-week|hari-dalam/, tag: "Mengenal Hari" },
  { match: /month-of-the-year|bulan-dalam/, tag: "Mengenal Bulan" },
  { match: /montessori|busy-jar|play-mat|sensori/, tag: "Sensorik" },
  { match: /worksheet/, tag: "Worksheet" },
  { match: /flashcard/, tag: "Flashcard" },
];

type TaggableProduct = {
  slug: string;
  name: string;
  category?: string;
  ribbon?: string;
  featured?: boolean;
  trending?: boolean;
  tags?: string[];
};

export function getProductTags(product: TaggableProduct): string[] {
  const tags = new Set<string>(product.tags ?? []);
  if (product.category) tags.add(product.category);
  if (product.ribbon) tags.add(product.ribbon);
  if (product.featured) tags.add("Favorit");
  if (product.trending) tags.add("Trending");

  const haystack = `${product.slug} ${product.name}`.toLowerCase();
  for (const rule of TOPIC_TAG_RULES) {
    if (rule.match.test(haystack)) tags.add(rule.tag);
  }

  return Array.from(tags);
}

function computeAllTags(products: CollectionProduct[]): string[] {
  return Array.from(
    new Set(products.flatMap((product) => getProductTags(product))),
  ).sort((a, b) => a.localeCompare(b, "id"));
}

function computeAllAgeRanges(products: CollectionProduct[]): string[] {
  return Array.from(new Set(products.map((product) => product.ageRange))).sort(
    (a, b) => {
      const numA = parseInt(a.replace(/\D/g, ""), 10);
      const numB = parseInt(b.replace(/\D/g, ""), 10);
      return numA - numB;
    },
  );
}

// Marketplace branding is shared across every product. `price` on a product
// is stored in thousands of Rupiah (e.g. 35 = Rp35.000). Each platform then
// applies its own discount share on top of that original price, so the
// original vs. discounted price differs per product instead of a single
// fixed amount for every page.
const marketplacePlatforms: Array<
  Omit<Marketplace, "originalPrice" | "discountedPrice">
> = [
  { name: "Shopee", color: "#EE4D2D", hoverColor: "#d43f21", icon: "arrow_forward" },
  { name: "Tokopedia", color: "#03AC0E", hoverColor: "#028b0b", icon: "arrow_forward" },
  { name: "TikTok Shop", color: "#000000", hoverColor: "#111111", icon: "arrow_forward" },
  { name: "WhatsApp", color: "#25D366", hoverColor: "#1da851", icon: "chat" },
];
const marketplaceDiscountShare = [1, 0.9, 0.9, 0.8];
const marketplacePricingKeys: Array<keyof ProductMarketplacePricing> = [
  "shopee",
  "tokopedia",
  "tiktokShop",
  "whatsapp",
];

// Products with `marketplace` pricing from the backend use those exact
// before/after discount numbers. Products without it fall back to a
// computed estimate off their base price.
function buildMarketplaces(
  pricing: ProductMarketplacePricing | undefined,
  basePrice: number,
): Marketplace[] {
  if (pricing) {
    return marketplacePlatforms.map((platform, i) => {
      const key = marketplacePricingKeys[i];
      if (key === "whatsapp") {
        const { beforeDiscount, afterDiscount } = pricing.whatsapp;
        return { ...platform, originalPrice: beforeDiscount, discountedPrice: afterDiscount };
      }
      return { ...platform, link: pricing[key].link, originalPrice: 0, discountedPrice: 0 };
    });
  }

  const originalPrice = Math.round(basePrice * 1000);
  return marketplacePlatforms.map((platform, i) => ({
    ...platform,
    originalPrice,
    discountedPrice: Math.round(originalPrice * marketplaceDiscountShare[i]),
  }));
}

// ---------------------------------------------------------------------------
// Backend-driven content (fetched from the Laravel API in rava-nextjs-be)
// ---------------------------------------------------------------------------

export async function getCategories(): Promise<Category[]> {
  return apiGet<Category[]>("/categories");
}

export async function getFeatures(): Promise<Feature[]> {
  return apiGet<Feature[]>("/features");
}

export async function getTestimonials(): Promise<Testimonial[]> {
  return apiGet<Testimonial[]>("/testimonials");
}

export type TrustStat = { value: string; label: string; color: string };

export async function getTrustStats(): Promise<TrustStat[]> {
  return apiGet<TrustStat[]>("/trust-stats");
}

export async function getSiteFaqs(): Promise<FaqItem[]> {
  return apiGet<FaqItem[]>("/faqs?per_page=50");
}

export async function getBlogPosts(): Promise<BlogPost[]> {
  return apiGet<BlogPost[]>("/blog?published=1&per_page=100");
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPost | null> {
  return apiGetOrNull<BlogPost>(
    `/blog/${encodeURIComponent(slug)}?published=1`,
  );
}

export async function getAllBlogSlugs(): Promise<string[]> {
  const posts = await getBlogPosts();
  return posts.map((post) => post.slug);
}

export async function getCollectionProducts(): Promise<CollectionProduct[]> {
  return apiGet<CollectionProduct[]>("/products?per_page=100");
}

// Homepage "Our Top Rated Tools" — products flagged featured: true
export async function getFeaturedProducts(): Promise<CollectionProduct[]> {
  const products = await getCollectionProducts();
  return products
    .filter((product) => product.featured)
    .map((product) => ({ ...product, tags: getProductTags(product) }));
}

// Homepage "Trending Right Now" — products flagged trending: true
export async function getTrendingProducts(): Promise<TrendingProduct[]> {
  const products = await getCollectionProducts();
  return products
    .filter((product) => product.trending)
    .map((product) => ({
      slug: product.slug,
      name: product.name,
      description: product.description,
      price: product.marketplace.whatsapp.beforeDiscount,
      discount: product.marketplace.whatsapp.afterDiscount,
      image: product.image,
    }));
}

export async function getAllTags(): Promise<string[]> {
  return computeAllTags(await getCollectionProducts());
}

export async function getAllAgeRanges(): Promise<string[]> {
  return computeAllAgeRanges(await getCollectionProducts());
}

export async function getAllProductSlugs(): Promise<string[]> {
  const products = await getCollectionProducts();
  return products.map((product) => product.slug);
}

type ApiProductDetail = {
  slug: string;
  name: string;
  category: string | null;
  ageRange: string | null;
  description: string | null;
  price: number | null;
  rating: number;
  reviewCount: number;
  heroImage: string | null;
  thumbnails: string[];
  marketplace: ProductMarketplacePricing;
  accordion: AccordionItemData[];
  tags: string[] | null;
};

export async function getProductBySlug(
  slug: string,
): Promise<ProductDetailData | null> {
  const match = await apiGetOrNull<ApiProductDetail>(
    `/products/${encodeURIComponent(slug)}`,
  );
  if (!match) return null;

  const basePrice = match.price ?? 50;

  return {
    slug: match.slug,
    name: match.name,
    category: match.category ?? productDetail.category,
    ageRange: match.ageRange ?? productDetail.ageRange,
    description: match.description ?? "",
    price: match.price ?? undefined,
    rating: match.rating ?? productDetail.rating,
    reviewCount: match.reviewCount ?? productDetail.reviewCount,
    heroImage: match.heroImage ?? "",
    thumbnails: match.thumbnails?.length
      ? match.thumbnails
      : productDetail.thumbnails,
    marketplaces: buildMarketplaces(match.marketplace, basePrice),
    accordion: match.accordion?.length ? match.accordion : productAccordionFallback,
    tags: match.tags ?? [],
  };
}

export async function getRelatedProducts(
  excludeSlug: string,
): Promise<RelatedProduct[]> {
  const products = await getCollectionProducts();
  const pool = products.filter((product) => product.slug !== excludeSlug);
  const shuffled = [...pool].sort(() => Math.random() - 0.5);

  return shuffled.slice(0, 4).map((product) => ({
    slug: product.slug,
    category: product.category,
    name: product.name,
    price: product.marketplace.whatsapp.beforeDiscount,
    discount: product.marketplace.whatsapp.afterDiscount,
    image: product.image,
  }));
}
