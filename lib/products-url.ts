export type ProductsFilterParams = {
  category?: string;
  tag?: string;
  ageRange?: string;
};

export function buildProductsHref(params: ProductsFilterParams): string {
  const search = new URLSearchParams();
  if (params.category) search.set("category", params.category);
  if (params.tag) search.set("tag", params.tag);
  if (params.ageRange) search.set("ageRange", params.ageRange);
  const query = search.toString();
  return query ? `/products?${query}` : "/products";
}
