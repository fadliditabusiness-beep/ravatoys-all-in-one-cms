import Dropdown from "@/components/molecules/Dropdown";
import { getAllTags } from "@/lib/data";
import { buildProductsHref } from "@/lib/products-url";

type TagFilterDropdownProps = {
  selected?: string;
  category?: string;
  ageRange?: string;
};

export default async function TagFilterDropdown({
  selected,
  category,
  ageRange,
}: TagFilterDropdownProps) {
  const allTags = await getAllTags();
  const buildHref = (tag?: string) =>
    buildProductsHref({ category, tag, ageRange });

  const items = [
    { key: "all", label: "Semua Tag", href: buildHref(undefined), active: !selected },
    ...allTags.map((tag) => ({
      key: tag,
      label: tag,
      href: buildHref(tag),
      active: selected === tag,
    })),
  ];

  return <Dropdown triggerLabel={selected ?? "Tag"} items={items} />;
}
