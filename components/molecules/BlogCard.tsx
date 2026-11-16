import Image from "next/image";
import Link from "next/link";
import MaterialIcon from "@/components/atoms/MaterialIcon";
import { formatDate } from "@/lib/date";
import type { BlogPost } from "@/lib/types";

export default function BlogCard({ slug, title, excerpt, image, publishedAt }: BlogPost) {
  return (
    <Link
      href={`/blog/${slug}`}
      className="focus-ring product-card bg-surface-container-lowest rounded-xl overflow-hidden flex flex-col group block"
    >
      <div className="w-full aspect-video relative overflow-hidden bg-surface-container">
        {image ? (
          <Image
            src={image}
            alt={title}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="image-zoom object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <MaterialIcon name="article" className="text-5xl text-on-surface-variant/30" />
          </div>
        )}
      </div>
      <div className="p-6 flex flex-col flex-1">
        {publishedAt && (
          <span className="text-label-caps font-label-caps text-secondary mb-2 block">
            {formatDate(publishedAt)}
          </span>
        )}
        <h3 className="font-headline-md text-headline-md text-primary mb-2">{title}</h3>
        {excerpt && (
          <p className="font-body-md text-on-surface-variant text-sm line-clamp-3 mb-4">
            {excerpt}
          </p>
        )}
        <span className="mt-auto inline-flex items-center gap-2 text-secondary font-bold text-sm">
          Baca Selengkapnya
          <MaterialIcon
            name="arrow_forward"
            className="transition-transform group-hover:translate-x-2"
          />
        </span>
      </div>
    </Link>
  );
}
