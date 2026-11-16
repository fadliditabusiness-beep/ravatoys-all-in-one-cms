"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import MaterialIcon from "@/components/atoms/MaterialIcon";

type CarouselProps = {
  children: ReactNode;
  ariaLabel: string;
  itemCount: number;
  scrollAmount?: number;
};

export default function Carousel({
  children,
  ariaLabel,
  itemCount,
  scrollAmount = 340,
}: CarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  const updateBounds = () => {
    const node = trackRef.current;
    if (!node) return;
    setCanScrollPrev(node.scrollLeft > 4);
    setCanScrollNext(
      node.scrollLeft + node.clientWidth < node.scrollWidth - 4,
    );
  };

  useEffect(() => {
    updateBounds();
    const node = trackRef.current;
    if (!node) return;

    node.addEventListener("scroll", updateBounds, { passive: true });
    window.addEventListener("resize", updateBounds);
    return () => {
      node.removeEventListener("scroll", updateBounds);
      window.removeEventListener("resize", updateBounds);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [itemCount]);

  const scrollBy = (delta: number) => {
    trackRef.current?.scrollBy({ left: delta, behavior: "smooth" });
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      scrollBy(scrollAmount);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      scrollBy(-scrollAmount);
    }
  };

  return (
    <div>
      <div className="flex justify-end gap-2 mb-4">
        <button
          type="button"
          aria-label="Sebelumnya"
          disabled={!canScrollPrev}
          onClick={() => scrollBy(-scrollAmount)}
          className="focus-ring w-10 h-10 rounded-full border border-outline flex items-center justify-center hover:bg-primary hover:text-white transition-all disabled:opacity-30 disabled:pointer-events-none"
        >
          <MaterialIcon name="chevron_left" />
        </button>
        <button
          type="button"
          aria-label="Berikutnya"
          disabled={!canScrollNext}
          onClick={() => scrollBy(scrollAmount)}
          className="focus-ring w-10 h-10 rounded-full border border-outline flex items-center justify-center hover:bg-primary hover:text-white transition-all disabled:opacity-30 disabled:pointer-events-none"
        >
          <MaterialIcon name="chevron_right" />
        </button>
      </div>
      <div
        ref={trackRef}
        role="region"
        aria-label={ariaLabel}
        tabIndex={0}
        onKeyDown={handleKeyDown}
        className="focus-ring flex gap-gutter overflow-x-auto hide-scrollbar pb-8 scroll-smooth snap-x snap-mandatory [&>*]:snap-start"
      >
        {children}
      </div>
    </div>
  );
}
