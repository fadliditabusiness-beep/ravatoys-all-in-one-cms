import Image from "next/image";
import Link from "next/link";
import MaterialIcon from "@/components/atoms/MaterialIcon";
import { formatDate } from "@/lib/date";
import type { BlogPost } from "@/lib/types";

export default function BlogPostContent({ post }: { post: BlogPost }) {
  return (
    <article className="max-w-3xl mx-auto px-margin-mobile md:px-margin-desktop">
      <Link
        href="/blog"
        className="focus-ring inline-flex items-center gap-2 text-secondary font-bold mb-stack-md hover:gap-3 transition-all duration-300"
      >
        <MaterialIcon name="arrow_back" />
        <span>Kembali ke Blog</span>
      </Link>

      {post.publishedAt && (
        <span className="text-label-caps font-label-caps text-secondary mb-stack-sm block">
          {formatDate(post.publishedAt)}
        </span>
      )}

      <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-primary mb-stack-md">
        {post.title}
      </h1>

      {post.image && (
        <div className="relative w-full aspect-video rounded-xl overflow-hidden mb-stack-lg bg-surface-container">
          <Image
            src={post.image}
            alt={post.title}
            fill
            sizes="(max-width: 768px) 100vw, 768px"
            className="object-cover"
            priority
          />
        </div>
      )}

      <div className="blog-content" dangerouslySetInnerHTML={{ __html: post.content }} />
    </article>
  );
}
