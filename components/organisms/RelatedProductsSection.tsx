import Carousel from "@/components/molecules/Carousel";
import RelatedProductCard from "@/components/molecules/RelatedProductCard";
import { getRelatedProducts } from "@/lib/data";

type RelatedProductsSectionProps = {
  excludeSlug?: string;
};

export default async function RelatedProductsSection({
  excludeSlug,
}: RelatedProductsSectionProps) {
  const relatedProducts = await getRelatedProducts(excludeSlug ?? "");

  return (
    <div className="mt-section-gap">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h2 className="text-headline-lg font-headline-lg text-primary">
            Pairs Well With
          </h2>
          <p className="text-on-surface-variant">Extend their play ecosystem</p>
        </div>
      </div>
      <Carousel ariaLabel="Produk terkait" itemCount={relatedProducts.length}>
        {relatedProducts.map((product) => (
          <RelatedProductCard key={product.name} {...product} />
        ))}
      </Carousel>
    </div>
  );
}
