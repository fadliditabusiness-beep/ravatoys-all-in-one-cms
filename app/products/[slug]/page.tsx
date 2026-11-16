import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductDetailTemplate from "@/components/templates/ProductDetailTemplate";
import JsonLd from "@/components/atoms/JsonLd";
import { absoluteUrl, getAllProductSlugs, getProductBySlug, siteConfig } from "@/lib/data";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  try {
    const slugs = await getAllProductSlugs();
    return slugs.map((slug) => ({ slug }));
  } catch {
    // Backend unreachable at build time (e.g. building the Docker image
    // before the API container exists) — fall back to on-demand rendering.
    return [];
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    return { title: "Produk" };
  }

  return {
    title: product.name,
    description: product.description,
    alternates: {
      canonical: `/products/${product.slug}`,
    },
    openGraph: {
      type: "website",
      title: product.name,
      description: product.description,
      images: [{ url: product.heroImage }],
    },
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const whatsappPrice = product.marketplaces.find((m) => m.name === "WhatsApp");
  const price = product.price ?? whatsappPrice?.discountedPrice;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Product",
          name: product.name,
          description: product.description,
          image: [absoluteUrl(product.heroImage)],
          category: product.category,
          ...(price !== undefined && {
            offers: {
              "@type": "Offer",
              url: `${siteConfig.url}/products/${product.slug}`,
              priceCurrency: "IDR",
              price,
              availability: "https://schema.org/InStock",
            },
          }),
          ...(product.reviewCount > 0 && {
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: product.rating,
              reviewCount: product.reviewCount,
            },
          }),
        }}
      />
      <ProductDetailTemplate product={product} />
    </>
  );
}
