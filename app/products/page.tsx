import type { Metadata } from "next";
import ProductListTemplate from "@/components/templates/ProductListTemplate";

export const metadata: Metadata = {
  title: "Semua Produk Mainan Edukatif",
  description:
    "Jelajahi koleksi flashcard, sensory play, buku mewarnai, wipe & clean, montessori, dan worksheet edukatif untuk anak usia 2-8 tahun. Gratis ongkir ke seluruh Indonesia.",
};

type ProductsPageProps = {
  searchParams: Promise<{
    category?: string;
    tag?: string;
    ageRange?: string;
    sort?: string;
  }>;
};

export default async function ProductsPage({
  searchParams,
}: ProductsPageProps) {
  const { category, tag, ageRange, sort } = await searchParams;
  return (
    <ProductListTemplate
      selectedCategory={category}
      selectedTag={tag}
      selectedAgeRange={ageRange}
      selectedSort={sort}
    />
  );
}
