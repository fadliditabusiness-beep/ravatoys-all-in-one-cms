import type { Metadata } from "next";
import CheckoutTemplate from "@/components/templates/CheckoutTemplate";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Isi data diri dan alamat pengiriman untuk melanjutkan pesanan.",
  robots: { index: false, follow: true },
};

export default function CheckoutPage() {
  return <CheckoutTemplate />;
}
