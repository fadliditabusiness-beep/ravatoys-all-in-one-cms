import BlogCard from "@/components/molecules/BlogCard";
import RevealOnScroll from "@/components/atoms/RevealOnScroll";
import { getBlogPosts } from "@/lib/data";

export default async function BlogGrid() {
  const posts = await getBlogPosts();

  return (
    <section className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
      {posts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter">
          {posts.map((post, i) => (
            <RevealOnScroll key={post.slug} delay={(i % 6) * 60}>
              <BlogCard {...post} />
            </RevealOnScroll>
          ))}
        </div>
      ) : (
        <p className="text-center font-body-md text-on-surface-variant py-12">
          Belum ada artikel blog.
        </p>
      )}
    </section>
  );
}
