import type { ReactNode } from "react";
import Link from "next/link";
import Header from "@/components/organisms/Header";
import Footer from "@/components/organisms/Footer";
import { formatDate } from "@/lib/date";
import { LEGAL_UPDATED_AT, legalLinks } from "@/lib/legal";
import type { LegalDocument } from "@/lib/legal";

type LegalTemplateProps = {
  document: LegalDocument;
  href: string;
  // Rendered between the page intro and the text.
  children?: ReactNode;
};

export default function LegalTemplate({
  document,
  href,
  children,
}: LegalTemplateProps) {
  return (
    <>
      <Header />
      <main className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop pt-header-offset pb-section-gap">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-display-lg-mobile md:text-display-lg font-display-lg text-primary mb-stack-sm">
            {document.title}
          </h1>
          <p className="text-body-lg text-on-surface-variant mb-stack-sm">
            {document.description}
          </p>
          <p className="text-sm text-on-surface-variant mb-stack-lg">
            Terakhir diperbarui{" "}
            <time dateTime={LEGAL_UPDATED_AT}>
              {formatDate(LEGAL_UPDATED_AT)}
            </time>
          </p>

          {children}

          <div className="space-y-10">
            {document.sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-[160px]"
              >
                <h2 className="text-headline-md font-headline-md text-primary mb-stack-sm">
                  {section.title}
                </h2>
                <div className="space-y-4 text-body-md text-on-surface-variant">
                  {section.body.map((block, i) =>
                    Array.isArray(block) ? (
                      <ul key={i} className="list-disc pl-6 space-y-2">
                        {block.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    ) : (
                      <p key={i}>{block}</p>
                    ),
                  )}
                </div>
              </section>
            ))}
          </div>

          <nav
            aria-label="Halaman terkait"
            className="mt-stack-lg pt-stack-md border-t border-outline-variant/50 flex flex-wrap gap-x-6 gap-y-3"
          >
            {[...legalLinks, { label: "Hubungi Kami", href: "/contact" }]
              .filter((link) => link.href !== href)
              .map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="focus-ring text-secondary font-bold hover:underline"
                >
                  {link.label}
                </Link>
              ))}
          </nav>
        </div>
      </main>
      <Footer />
    </>
  );
}
