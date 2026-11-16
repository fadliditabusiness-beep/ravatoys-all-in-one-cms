import Dropdown from "@/components/molecules/Dropdown";
import { getCategories } from "@/lib/data";
import { buildProductsHref } from "@/lib/products-url";

type CategoryFilterDropdownProps = {
  selected?: string;
  tag?: string;
  ageRange?: string;
};

export default async function CategoryFilterDropdown({
  selected,
  tag,
  ageRange,
}: CategoryFilterDropdownProps) {
  const categories = await getCategories();
  const buildHref = (category?: string) =>
    buildProductsHref({ category, tag, ageRange });

  const items = [
    { key: "all", label: "Semua Kategori", href: buildHref(undefined), active: !selected },
    ...categories.map((category) => ({
      key: category.name,
      label: category.name,
      href: buildHref(category.name),
      active: selected === category.name,
    })),
  ];

  return <Dropdown triggerLabel={selected ?? "Kategori"} items={items} />;
}
