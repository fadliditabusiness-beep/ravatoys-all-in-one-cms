"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import NavLink from "@/components/atoms/NavLink";
import MaterialIcon from "@/components/atoms/MaterialIcon";
import { navLinks } from "@/lib/data";

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

export default function MobileNavDrawer() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const firstFocusable = panelRef.current?.querySelector<HTMLElement>(
      FOCUSABLE_SELECTOR,
    );
    firstFocusable?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
        return;
      }

      if (e.key !== "Tab" || !panelRef.current) return;

      const focusable = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <div className="md:hidden">
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-nav-panel"
        aria-label={open ? "Tutup menu" : "Buka menu"}
        onClick={() => setOpen((v) => !v)}
        className="focus-ring w-10 h-10 flex items-center justify-center text-primary"
      >
        <MaterialIcon name={open ? "close" : "menu"} className="text-3xl" />
      </button>

      {open && (
        <>
          <div
            className="fixed inset-0 z-[60] bg-primary/40 backdrop-blur-sm animate-fade-in"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />
          <div
            id="mobile-nav-panel"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Menu navigasi"
            className="fixed right-0 top-0 z-[70] h-full w-[80%] max-w-sm bg-surface-container-lowest shadow-elevation-3 animate-drawer-in flex flex-col"
          >
            <div className="flex justify-end p-6">
              <button
                type="button"
                aria-label="Tutup menu"
                onClick={() => setOpen(false)}
                className="focus-ring w-10 h-10 flex items-center justify-center text-primary"
              >
                <MaterialIcon name="close" className="text-3xl" />
              </button>
            </div>
            <nav className="flex flex-col gap-2 px-8">
              {navLinks.map((link) => (
                <div key={link.label} className="py-2 text-headline-md">
                  <NavLink
                    href={link.href}
                    label={link.label}
                    active={
                      link.href === "/"
                        ? pathname === "/"
                        : pathname.startsWith(link.href) && link.href !== "/"
                    }
                  />
                </div>
              ))}
            </nav>
          </div>
        </>
      )}
    </div>
  );
}
