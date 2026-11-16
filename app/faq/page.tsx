import type { Metadata } from "next";
import FaqTemplate from "@/components/templates/FaqTemplate";
import JsonLd from "@/components/atoms/JsonLd";
import { getSiteFaqs } from "@/lib/data";

export const metadata: Metadata = {
  title: "FAQ - Pertanyaan Umum",
  description:
    "Jawaban seputar pemesanan, pengiriman, dan produk RAVA Toys.",
};

export default async function FaqPage() {
  const faqs = await getSiteFaqs();

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.answer,
            },
          })),
        }}
      />
      <FaqTemplate />
    </>
  );
}
