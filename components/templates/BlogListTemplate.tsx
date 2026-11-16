import Header from "@/components/organisms/Header";
import Footer from "@/components/organisms/Footer";
import PageHero from "@/components/organisms/PageHero";
import BlogGrid from "@/components/organisms/BlogGrid";

export default function BlogListTemplate() {
  return (
    <>
      <Header />
      <main className="pt-header-offset pb-section-gap">
        <PageHero
          breadcrumb={["Home", "Blog"]}
          title="Blog"
          description="Tips, inspirasi bermain, dan cerita seputar tumbuh kembang anak dari tim RAVA Toys."
        />
        <BlogGrid />
      </main>
      <Footer />
    </>
  );
}
