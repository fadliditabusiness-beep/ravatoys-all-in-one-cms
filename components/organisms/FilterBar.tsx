import CategoryFilterDropdown from "@/components/molecules/CategoryFilterDropdown";
import TagFilterDropdown from "@/components/molecules/TagFilterDropdown";
import AgeRangeFilterDropdown from "@/components/molecules/AgeRangeFilterDropdown";
import SortSelect from "@/components/molecules/SortSelect";
import { sortOptions } from "@/lib/data";

type FilterBarProps = {
  selectedCategory?: string;
  selectedTag?: string;
  selectedAgeRange?: string;
  selectedSort?: string;
};

export default function FilterBar({
  selectedCategory,
  selectedTag,
  selectedAgeRange,
  selectedSort,
}: FilterBarProps) {
  return (
    <section className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop mb-stack-lg">
      <div className="flex flex-wrap items-center justify-between gap-gutter p-6 bg-surface-container-low rounded-xl">
        <div className="flex flex-wrap items-center gap-stack-md">
          <CategoryFilterDropdown
            selected={selectedCategory}
            tag={selectedTag}
            ageRange={selectedAgeRange}
          />
          <TagFilterDropdown
            selected={selectedTag}
            category={selectedCategory}
            ageRange={selectedAgeRange}
          />
          <AgeRangeFilterDropdown
            selected={selectedAgeRange}
            category={selectedCategory}
            tag={selectedTag}
          />
        </div>
        <SortSelect options={sortOptions} selected={selectedSort} />
      </div>
    </section>
  );
}
