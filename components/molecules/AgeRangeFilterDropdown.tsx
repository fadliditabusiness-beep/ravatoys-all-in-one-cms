import Dropdown from "@/components/molecules/Dropdown";
import { getAllAgeRanges } from "@/lib/data";
import { buildProductsHref } from "@/lib/products-url";

type AgeRangeFilterDropdownProps = {
  selected?: string;
  category?: string;
  tag?: string;
};

export default async function AgeRangeFilterDropdown({
  selected,
  category,
  tag,
}: AgeRangeFilterDropdownProps) {
  const allAgeRanges = await getAllAgeRanges();

  const items = [
    {
      key: "all",
      label: "Semua Usia",
      href: buildProductsHref({ category, tag }),
      active: !selected,
    },
    ...allAgeRanges.map((ageRange) => ({
      key: ageRange,
      label: ageRange,
      href: buildProductsHref({ category, tag, ageRange }),
      active: selected === ageRange,
    })),
  ];

  return <Dropdown triggerLabel={selected ?? "Usia"} items={items} />;
}
