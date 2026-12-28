"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import MaterialIcon from "@/components/atoms/MaterialIcon";
import Input from "@/components/atoms/Input";
import Textarea from "@/components/atoms/Textarea";
import Label from "@/components/atoms/Label";
import { useCartStore } from "@/lib/store/cart-store";
import { siteConfig } from "@/lib/data";

const cardClasses =
  "bg-surface-container-lowest shadow-md rounded-xl p-6 md:p-8 border border-surface-variant/30";

export default function DataDeletionPanel() {
  const [status, setStatus] = useState<"idle" | "done" | "failed">("idle");
  const [nama, setNama] = useState("");
  const [noHp, setNoHp] = useState("");
  const [keterangan, setKeterangan] = useState("");

  const handleClearBrowser = () => {
    try {
      // clear() persists an empty cart, so the stored key goes afterwards.
      useCartStore.getState().clear();
      useCartStore.persist.clearStorage();
      setStatus("done");
    } catch {
      setStatus("failed");
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    const sections = [
      "*PERMINTAAN HAPUS DATA*",
      `Nama : ${nama}\nNo. HP : ${noHp}`,
      "Saya meminta data pribadi saya yang terkait dengan nomor ini dihapus.",
    ];
    if (keterangan.trim()) {
      sections.push(`Keterangan:\n${keterangan.trim()}`);
    }

    window.location.href = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(sections.join("\n\n"))}`;
  };

  return (
    <div className="space-y-6 mb-stack-lg">
      <section className={cardClasses}>
        <h2 className="text-headline-md font-headline-md text-primary mb-2">
          Data di browser ini
        </h2>
        <p className="text-on-surface-variant mb-6">
          Mengosongkan keranjang belanja yang tersimpan di perangkat ini. Data
          langsung terhapus dan tidak dapat dikembalikan.
        </p>
        <button
          type="button"
          onClick={handleClearBrowser}
          className="focus-ring inline-flex items-center gap-2 border-2 border-error text-error px-8 py-3 rounded-full font-bold active-scale transition-all hover:bg-error-container"
        >
          <MaterialIcon name="delete" />
          <span>Hapus data di browser</span>
        </button>
        <p role="status" className="text-sm font-semibold mt-4 empty:hidden">
          {status === "done" && "Data keranjang di browser ini sudah dihapus."}
          {status === "failed" &&
            "Data gagal dihapus. Hapus data situs lewat pengaturan browser kamu."}
        </p>
      </section>

      <form onSubmit={handleSubmit} className={`${cardClasses} space-y-4`}>
        <div>
          <h2 className="text-headline-md font-headline-md text-primary mb-2">
            Data pesanan dan percakapan
          </h2>
          <p className="text-on-surface-variant">
            Isi data berikut, lalu kirim pesan yang terbuka di WhatsApp.
            Permintaan baru kami terima setelah pesan itu terkirim.
          </p>
        </div>
        <div>
          <Label htmlFor="hapus-nama">Nama Lengkap *</Label>
          <Input
            id="hapus-nama"
            required
            value={nama}
            onChange={(e) => setNama(e.target.value)}
            placeholder="Nama saat memesan"
          />
        </div>
        <div>
          <Label htmlFor="hapus-hp">No. HP / WhatsApp *</Label>
          <Input
            id="hapus-hp"
            required
            type="tel"
            value={noHp}
            onChange={(e) => setNoHp(e.target.value)}
            placeholder="Nomor saat memesan"
          />
        </div>
        <div>
          <Label htmlFor="hapus-keterangan">Keterangan (Opsional)</Label>
          <Textarea
            id="hapus-keterangan"
            rows={3}
            value={keterangan}
            onChange={(e) => setKeterangan(e.target.value)}
            placeholder="Contoh: hanya hapus alamat lama"
          />
        </div>
        <button
          type="submit"
          className="focus-ring w-full bg-[#25D366] text-white py-4 rounded-full font-bold bouncy-hover active-scale shadow-lg flex items-center justify-center gap-2"
        >
          <MaterialIcon name="chat" />
          <span>Kirim permintaan via WhatsApp</span>
        </button>
      </form>
    </div>
  );
}
