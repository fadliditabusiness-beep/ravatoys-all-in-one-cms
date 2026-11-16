import type { Metadata } from "next";
import BlogListTemplate from "@/components/templates/BlogListTemplate";

export const metadata: Metadata = {
  title: "Blog - Tips & Inspirasi Bermain Anak",
  description:
    "Tips, inspirasi bermain, dan cerita seputar tumbuh kembang anak dari tim RAVA Toys.",
};

export default function BlogPage() {
  return <BlogListTemplate />;
}
