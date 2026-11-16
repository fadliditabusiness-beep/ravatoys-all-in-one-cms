import CollectionProductCard from "@/components/molecules/CollectionProductCard";
import RevealOnScroll from "@/components/atoms/RevealOnScroll";
import { getCollectionProducts, getProductTags } from "@/lib/data";
import type { CollectionProduct } from "@/lib/types";

type ProductGridProps = {
  selectedCategory?: string;
  selectedTag?: string;
  selectedAgeRange?: string;
  selectedSort?: string;
};

function byRibbonFirst(ribbon: CollectionProduct["ribbon"]) {
  return (a: CollectionProduct, b: CollectionProduct) =>
    (a.ribbon === ribbon ? 0 : 1) - (b.ribbon === ribbon ? 0 : 1);
}

function sortProducts(
  products: CollectionProduct[],
  sort?: string,
): CollectionProduct[] {
  const sorted = [...products];

  switch (sort) {
    case "Terpopuler":
      return sorted.sort(byRibbonFirst("Best Seller"));
    case "Harga: Rendah ke Tinggi":
      return sorted.sort(
        (a, b) =>
          a.marketplace.whatsapp.afterDiscount -
          b.marketplace.whatsapp.afterDiscount,
      );
    case "Harga: Tinggi ke Rendah":
      return sorted.sort(
        (a, b) =>
          b.marketplace.whatsapp.afterDiscount -
          a.marketplace.whatsapp.afterDiscount,
      );
    default:
      return sorted.sort(byRibbonFirst("New"));
  }
}

export default async function ProductGrid({
  selectedCategory,
  selectedTag,
  selectedAgeRange,
  selectedSort,
}: ProductGridProps) {
  const collectionProducts = await getCollectionProducts();
  const filtered = collectionProducts
    .filter((product) =>
      selectedCategory ? product.category === selectedCategory : true,
    )
    .filter((product) =>
      selectedTag ? getProductTags(product).includes(selectedTag) : true,
    )
    .filter((product) =>
      selectedAgeRange ? product.ageRange === selectedAgeRange : true,
    );
  const products = sortProducts(filtered, selectedSort);

  return (
    <section className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
      {products.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter">
          {products.map((product, i) => (
            <RevealOnScroll key={product.slug} delay={(i % 8) * 60}>
              <CollectionProductCard
                {...product}
                tags={getProductTags(product)}
              />
            </RevealOnScroll>
          ))}
        </div>
      ) : (
        <p className="text-center font-body-md text-on-surface-variant py-12">
          Belum ada produk pada kategori ini.
        </p>
      )}
    </section>
  );
}
