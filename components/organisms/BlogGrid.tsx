import BlogFilterList from "@/components/organisms/BlogFilterList";
import { getBlogPosts } from "@/lib/data";

export default async function BlogGrid() {
  const posts = await getBlogPosts();

  return (
    <section className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
      {posts.length > 0 ? (
        // Only what a card shows travels to the browser, not every article.
        <BlogFilterList
          posts={posts.map(
            ({ slug, title, excerpt, image, publishedAt, type, category }) => ({
              slug,
              title,
              excerpt,
              image,
              publishedAt,
              type,
              category,
            }),
          )}
        />
      ) : (
        <p className="text-center font-body-md text-on-surface-variant py-12">
          Belum ada artikel blog.
        </p>
      )}
    </section>
  );
}
