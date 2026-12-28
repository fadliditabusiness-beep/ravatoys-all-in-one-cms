import type { Metadata } from "next";
import DataDeletionPanel from "@/components/organisms/DataDeletionPanel";
import LegalTemplate from "@/components/templates/LegalTemplate";
import { dataDeletion } from "@/lib/legal";

export const metadata: Metadata = {
  title: dataDeletion.title,
  description: dataDeletion.description,
  alternates: { canonical: "/data-deletion" },
};

export default function DataDeletionPage() {
  return (
    <LegalTemplate document={dataDeletion} href="/data-deletion">
      <DataDeletionPanel />
    </LegalTemplate>
  );
}
