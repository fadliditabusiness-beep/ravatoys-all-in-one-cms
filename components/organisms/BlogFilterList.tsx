"use client";

import { useState } from "react";
import BlogCard from "@/components/molecules/BlogCard";
import RevealOnScroll from "@/components/atoms/RevealOnScroll";
import type { BlogPostSummary, BlogPostType } from "@/lib/types";

const FILTERS: { type: BlogPostType; label: string }[] = [
  { type: "article", label: "Artikel" },
  { type: "video", label: "Video" },
  { type: "pictures", label: "Gambar" },
];

const typeOf = (post: BlogPostSummary): BlogPostType => post.type ?? "article";

export default function BlogFilterList({ posts }: { posts: BlogPostSummary[] }) {
  const [selected, setSelected] = useState<BlogPostType | null>(null);
  const available = FILTERS.filter(({ type }) =>
    posts.some((post) => typeOf(post) === type),
  );
  const shown = selected
    ? posts.filter((post) => typeOf(post) === selected)
    : posts;

  return (
    <>
      {available.length > 1 && (
        <div
          role="group"
          aria-label="Saring isi blog"
          className="flex flex-wrap gap-3 mb-stack-lg"
        >
          {[{ type: null, label: "Semua" }, ...available].map(
            ({ type, label }) => (
              <button
                key={label}
                type="button"
                aria-pressed={selected === type}
                onClick={() => setSelected(type)}
                className={`focus-ring min-h-11 px-5 rounded-full font-bold transition-colors ${
                  selected === type
                    ? "bg-primary text-on-primary"
                    : "bg-surface-container-lowest text-primary hover:bg-surface-container-highest"
                }`}
              >
                {label}
              </button>
            ),
          )}
        </div>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter">
        {shown.map((post, i) => (
          <RevealOnScroll key={post.slug} delay={(i % 6) * 60}>
            <BlogCard {...post} />
          </RevealOnScroll>
        ))}
      </div>
    </>
  );
}
