import Image from "next/image";
import { FaFacebookF, FaInstagram, FaTiktok, FaYoutube } from "react-icons/fa";
import Carousel from "@/components/molecules/Carousel";
import { youtubeEmbedUrl } from "@/lib/youtube";
import type { BlogPost } from "@/lib/types";

const PLATFORMS = [
  { key: "youtube", label: "YouTube", icon: <FaYoutube /> },
  { key: "tiktok", label: "TikTok", icon: <FaTiktok /> },
  { key: "instagram", label: "Instagram", icon: <FaInstagram /> },
  { key: "facebook", label: "Facebook", icon: <FaFacebookF /> },
] as const;

/** The slides of a picture post, or the player of a video, with its links. */
export default function PostMedia({ post }: { post: BlogPost }) {
  const images = post.images ?? [];
  const embedUrl = youtubeEmbedUrl(post.links?.youtube);
  const links = PLATFORMS.filter(({ key }) => post.links?.[key]);

  return (
    <div className="mb-stack-lg">
      {post.type === "pictures" ? (
        <Carousel
          ariaLabel={`Gambar: ${post.title}`}
          itemCount={images.length}
          scrollAmount={420}
        >
          {images.map((src, i) => (
            <div
              key={src}
              className="relative shrink-0 w-[85%] sm:w-[400px] aspect-[4/5] rounded-xl overflow-hidden bg-surface-container"
            >
              <Image
                src={src}
                alt={`Gambar ${i + 1} dari ${images.length}. Teksnya ada di bawah.`}
                fill
                sizes="(max-width: 640px) 85vw, 400px"
                className="object-cover"
                priority={i === 0}
              />
            </div>
          ))}
        </Carousel>
      ) : (
        <div className="relative mx-auto w-full max-w-[360px] aspect-[9/16] rounded-xl overflow-hidden bg-surface-container">
          {embedUrl ? (
            <iframe
              src={embedUrl}
              title={post.title}
              allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
              className="absolute inset-0 w-full h-full border-0"
            />
          ) : (
            post.image && (
              <Image
                src={post.image}
                alt=""
                fill
                sizes="360px"
                className="object-cover"
                priority
              />
            )
          )}
        </div>
      )}

      {links.length > 0 && (
        <div className="mt-stack-md flex flex-wrap items-center justify-center gap-3">
          <span className="font-bold text-primary">
            {post.type === "video" ? "Tonton di" : "Lihat juga di"}
          </span>
          {links.map(({ key, label, icon }) => (
            <a
              key={key}
              href={post.links?.[key]}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring min-h-11 inline-flex items-center gap-2 px-5 rounded-full bg-primary text-on-primary font-bold active-scale"
            >
              {icon}
              {label}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
