import type { Metadata } from "next";
import LegalTemplate from "@/components/templates/LegalTemplate";
import { privacyPolicy } from "@/lib/legal";

export const metadata: Metadata = {
  title: privacyPolicy.title,
  description: privacyPolicy.description,
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return <LegalTemplate document={privacyPolicy} href="/privacy" />;
}
