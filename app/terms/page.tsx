import type { Metadata } from "next";
import LegalTemplate from "@/components/templates/LegalTemplate";
import { termsOfService } from "@/lib/legal";

export const metadata: Metadata = {
  title: termsOfService.title,
  description: termsOfService.description,
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return <LegalTemplate document={termsOfService} href="/terms" />;
}
