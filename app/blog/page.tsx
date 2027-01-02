import type { Metadata } from "next";
import BlogListTemplate from "@/components/templates/BlogListTemplate";

export const metadata: Metadata = {
  title: "Blog - Tips & Inspirasi Bermain Anak",
  description:
    "Artikel, video, dan ide bermain seputar tumbuh kembang anak dari tim RAVA Toys.",
};

export default function BlogPage() {
  return <BlogListTemplate />;
}
