import Header from "@/components/organisms/Header";
import Footer from "@/components/organisms/Footer";
import BlogPostContent from "@/components/organisms/BlogPostContent";
import type { BlogPost } from "@/lib/types";

export default function BlogDetailTemplate({ post }: { post: BlogPost }) {
  return (
    <>
      <Header />
      <main className="pt-header-offset pb-section-gap">
        <BlogPostContent post={post} />
      </main>
      <Footer />
    </>
  );
}
