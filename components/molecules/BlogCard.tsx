import Image from "next/image";
import Link from "next/link";
import Badge from "@/components/atoms/Badge";
import MaterialIcon from "@/components/atoms/MaterialIcon";
import { formatDate } from "@/lib/date";
import type { BlogPostSummary } from "@/lib/types";

const KINDS = {
  article: { icon: "article", label: "Artikel", action: "Baca Selengkapnya" },
  video: { icon: "play_circle", label: "Video", action: "Tonton Video" },
  pictures: { icon: "photo_library", label: "Gambar", action: "Lihat Gambar" },
};

export default function BlogCard({
  slug,
  title,
  excerpt,
  image,
  publishedAt,
  type = "article",
  category,
}: BlogPostSummary) {
  const kind = KINDS[type];

  return (
    <Link
      href={`/blog/${slug}`}
      className="focus-ring product-card bg-surface-container-lowest rounded-xl overflow-hidden flex flex-col group h-full"
    >
      {/* 4:5 is the shape of the picture posts, so their text is never cut off. */}
      <div className="w-full aspect-[4/5] relative overflow-hidden bg-surface-container">
        {image ? (
          <Image
            src={image}
            alt=""
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="image-zoom object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <MaterialIcon name={kind.icon} className="text-5xl text-on-surface-variant/30" />
          </div>
        )}
        <Badge className="absolute bottom-4 left-4 bg-surface-container-lowest text-primary shadow">
          <span className="inline-flex items-center gap-1">
            <MaterialIcon name={kind.icon} className="text-[16px]" />
            {kind.label}
          </span>
        </Badge>
      </div>
      <div className="p-6 flex flex-col flex-1">
        {(publishedAt || category) && (
          <span className="text-label-caps font-label-caps text-secondary mb-2 block">
            {[category, publishedAt && formatDate(publishedAt)]
              .filter(Boolean)
              .join(" · ")}
          </span>
        )}
        <h3 className="font-headline-md text-headline-md text-primary mb-2">{title}</h3>
        {excerpt && (
          <p className="font-body-md text-on-surface-variant text-sm line-clamp-3 mb-4">
            {excerpt}
          </p>
        )}
        <span className="mt-auto inline-flex items-center gap-2 text-secondary font-bold text-sm">
          {kind.action}
          <MaterialIcon
            name="arrow_forward"
            className="transition-transform group-hover:translate-x-2"
          />
        </span>
      </div>
    </Link>
  );
}
