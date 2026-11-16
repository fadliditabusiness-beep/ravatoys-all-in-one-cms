import ProductCard from "@/components/molecules/ProductCard";
import SectionHeading from "@/components/atoms/SectionHeading";
import RevealOnScroll from "@/components/atoms/RevealOnScroll";
import { getFeaturedProducts } from "@/lib/data";

export default async function FeaturedProductsSection() {
  const featuredProducts = await getFeaturedProducts();
  return (
    <section className="py-section-gap px-margin-mobile md:px-margin-desktop bg-white">
      <div className="max-w-container-max mx-auto">
        <SectionHeading
          title="Produk Pilihan RAVA Toys"
          subtitle="Temukan koleksi mainan edukatif dan aktivitas belajar yang dirancang untuk menemani tumbuh kembang si kecil."
          align="center"
          className="mb-16"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
          {featuredProducts.map((product, i) => (
            <RevealOnScroll key={product.slug} delay={i * 60}>
              <ProductCard {...product} />
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
