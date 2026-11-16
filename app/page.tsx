import type { Metadata } from "next";
import HomeTemplate from "@/components/templates/HomeTemplate";

export const metadata: Metadata = {
  description:
    "Belanja mainan edukatif, sensory play, flashcard, dan buku aktivitas anak di RAVA Toys. Membantu anak usia 2-8 tahun belajar sambil bermain, aman dan ramah lingkungan.",
};

export default function Home() {
  return <HomeTemplate />;
}
