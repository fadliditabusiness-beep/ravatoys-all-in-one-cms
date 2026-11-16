import type { Metadata } from "next";
import CartTemplate from "@/components/templates/CartTemplate";

export const metadata: Metadata = {
  title: "Keranjang Belanja",
  description: "Tinjau produk pilihan kamu sebelum checkout.",
  robots: { index: false, follow: true },
};

export default function CartPage() {
  return <CartTemplate />;
}
