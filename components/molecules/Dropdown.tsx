"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import MaterialIcon from "@/components/atoms/MaterialIcon";

export type DropdownItem = {
  key: string;
  label: string;
  href: string;
  active: boolean;
};

type DropdownProps = {
  triggerLabel: string;
  items: DropdownItem[];
};

export default function Dropdown({ triggerLabel, items }: DropdownProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (e: MouseEvent) => {
      if (!containerRef.current?.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative">
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="focus-ring flex items-center gap-2 bg-surface-container-lowest px-5 py-3 rounded-full font-body-md border border-outline-variant hover:border-primary transition-colors"
      >
        {triggerLabel} <MaterialIcon name="expand_more" />
      </button>
      {open && (
        <div className="absolute left-0 top-full pt-2 w-56 max-h-80 overflow-y-auto z-20 animate-scale-in origin-top">
          <div
            role="listbox"
            className="bg-surface-container-lowest border border-outline-variant rounded-xl shadow-elevation-2 overflow-hidden"
          >
            {items.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                role="option"
                aria-selected={item.active}
                onClick={() => setOpen(false)}
                className={`focus-ring block px-5 py-3 font-body-md hover:bg-surface-container-low transition-colors ${
                  item.active ? "text-primary font-bold" : ""
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
