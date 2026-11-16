import Carousel from "@/components/molecules/Carousel";
import TrendingProductCard from "@/components/molecules/TrendingProductCard";
import { getTrendingProducts } from "@/lib/data";

export default async function TrendingCarousel() {
  const trendingProducts = await getTrendingProducts();
  return (
    <section className="py-section-gap px-margin-mobile md:px-margin-desktop overflow-hidden bg-surface-container-low">
      <div className="max-w-container-max mx-auto">
        <h2 className="font-headline-lg text-headline-lg text-primary mb-12">
          Trending Right Now
        </h2>
        <Carousel ariaLabel="Produk trending" itemCount={trendingProducts.length}>
          {trendingProducts.map((product) => (
            <TrendingProductCard key={product.name} {...product} />
          ))}
        </Carousel>
      </div>
    </section>
  );
}
