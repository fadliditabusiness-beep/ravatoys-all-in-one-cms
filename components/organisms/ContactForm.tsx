"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import MaterialIcon from "@/components/atoms/MaterialIcon";
import Input from "@/components/atoms/Input";
import Textarea from "@/components/atoms/Textarea";
import Label from "@/components/atoms/Label";
import { siteConfig } from "@/lib/data";

export default function ContactForm() {
  const [nama, setNama] = useState("");
  const [pesan, setPesan] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    const message = [
      "*PESAN DARI WEBSITE*",
      `Nama : ${nama}`,
      `Pesan:\n${pesan}`,
    ].join("\n\n");

    window.location.href = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-surface-container-lowest shadow-md rounded-xl p-6 md:p-8 border border-surface-variant/30 space-y-4"
    >
      <h2 className="text-headline-md font-headline-md text-primary mb-2">
        Kirim Pesan
      </h2>
      <div>
        <Label>Nama Lengkap *</Label>
        <Input
          required
          value={nama}
          onChange={(e) => setNama(e.target.value)}
          placeholder="Nama lengkap"
        />
      </div>
      <div>
        <Label>Pesan *</Label>
        <Textarea
          required
          rows={5}
          value={pesan}
          onChange={(e) => setPesan(e.target.value)}
          placeholder="Tulis pertanyaan atau pesan kamu di sini..."
        />
      </div>
      <button
        type="submit"
        className="focus-ring w-full bg-[#25D366] text-white py-4 rounded-full font-bold bouncy-hover active-scale shadow-lg flex items-center justify-center gap-2"
      >
        <MaterialIcon name="chat" />
        <span>Kirim via WhatsApp</span>
      </button>
      <p className="text-center text-sm text-on-surface-variant">
        Pesan dikirim lewat WhatsApp. Baca{" "}
        <Link href="/privacy" className="focus-ring underline">
          Kebijakan Privasi
        </Link>
        .
      </p>
    </form>
  );
}
