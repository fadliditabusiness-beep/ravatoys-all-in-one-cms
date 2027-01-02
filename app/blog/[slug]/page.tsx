import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BlogDetailTemplate from "@/components/templates/BlogDetailTemplate";
import JsonLd from "@/components/atoms/JsonLd";
import { youtubeEmbedUrl } from "@/lib/youtube";
import { absoluteUrl, getAllBlogSlugs, getBlogPostBySlug, siteConfig } from "@/lib/data";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  try {
    const slugs = await getAllBlogSlugs();
    return slugs.map((slug) => ({ slug }));
  } catch {
    // Backend unreachable at build time (e.g. building the Docker image
    // before the API container exists) — fall back to on-demand rendering.
    return [];
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);

  if (!post) {
    return { title: "Blog" };
  }

  return {
    title: post.title,
    description: post.excerpt ?? undefined,
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt ?? undefined,
      publishedTime: post.publishedAt ?? undefined,
      images: post.image ? [{ url: post.image }] : undefined,
    },
  };
}

export default async function BlogDetailPage({ params }: Props) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) notFound();

  const embedUrl = youtubeEmbedUrl(post.links?.youtube);

  return (
    <>
      {post.type === "video" && embedUrl && post.image && post.publishedAt && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "VideoObject",
            name: post.title,
            description: post.excerpt || post.title,
            thumbnailUrl: [absoluteUrl(post.image)],
            uploadDate: post.publishedAt,
            embedUrl,
          }}
        />
      )}
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.excerpt ?? undefined,
          ...(post.image && { image: [absoluteUrl(post.image)] }),
          ...(post.publishedAt && { datePublished: post.publishedAt }),
          author: { "@type": "Organization", name: siteConfig.name },
          publisher: { "@type": "Organization", name: siteConfig.name },
        }}
      />
      <BlogDetailTemplate post={post} />
    </>
  );
}
