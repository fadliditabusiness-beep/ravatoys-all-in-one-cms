import Header from "@/components/organisms/Header";
import Footer from "@/components/organisms/Footer";
import ProductGallery from "@/components/organisms/ProductGallery";
import ProductInfo from "@/components/organisms/ProductInfo";
import ProductAccordionSection from "@/components/organisms/ProductAccordionSection";
import RelatedProductsSection from "@/components/organisms/RelatedProductsSection";
import FaqSection from "@/components/organisms/FaqSection";
import type { ProductDetailData } from "@/lib/types";

type ProductDetailTemplateProps = {
  product: ProductDetailData;
};

export default function ProductDetailTemplate({
  product,
}: ProductDetailTemplateProps) {
  return (
    <>
      <Header />
      <main className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop pt-header-offset pb-section-gap">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
          <ProductGallery
            mainImage={product.heroImage}
            thumbnails={product.thumbnails}
            productName={product.name}
            category={product.category}
          />
          <ProductInfo
            slug={product.slug}
            category={product.category}
            ageRange={product.ageRange}
            name={product.name}
            rating={product.rating}
            reviewCount={product.reviewCount}
            description={product.description}
            image={product.heroImage}
            marketplaces={product.marketplaces}
            tags={product.tags}
          />
        </div>

        <div className="mt-section-gap grid grid-cols-1 lg:grid-cols-12 gap-gutter">
          <ProductAccordionSection items={product.accordion} />
        </div>

        <RelatedProductsSection excludeSlug={product.slug} />
        {/* TODO(reviews): wire ReviewsSection to a per-product review API once the backend supports it */}
        <FaqSection />
      </main>
      <Footer />
    </>
  );
}
