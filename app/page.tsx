"use client";
import Banner from "@/components/Banner";
import Category from "@/components/Category";
import Doa from "@/components/Doa";
import Donations from "@/components/Donations";
import ImageSlider from "@/components/ImageSlider";
import News from "@/components/News";
import Recomend from "@/components/Recomend";
import React from "react";

export default function page() {
  const demo = [
    {
      id: "1",
      title:
        "Komunitas Kampar Berbagi Sejahterakan Ratusan Masyarakat Miskin di Semplak Melalui Program",
      description: "04 Agustus 2025",
      image:
        "https://rumah-yatim.org/_next/image?url=https%3A%2F%2Fstoragev2.universa.vip%2Fassets%2F2a24167b-4c71-4476-bc47-4db49272e682&w=256&q=75",
    },
    {
      id: "2",
      title:
        "Bantuan Biaya Hidup untuk Nek Mani, Lansia Prasejahtera di Padang yang Rawat Cucu",
      description: "29 Juli 2025",
      image:
        "https://rumah-yatim.org/_next/image?url=https%3A%2F%2Fstoragev2.universa.vip%2Fassets%2F64291121-1f45-47f1-98e1-a10e746a1311&w=256&q=75",
    },
    {
      id: "3",
      title:
        "Senyum Sumringah Kakek Zaenal Saat Kembali Terima Bantuan Biaya Hidup",
      description: "27 Juli 2025",
      image:
        "https://rumah-yatim.org/_next/image?url=https%3A%2F%2Fstoragev2.universa.vip%2Fassets%2Fe410838f-9160-4788-83df-eb9d77cdafc7&w=256&q=75",
    },
    {
      id: "4",
      title:
        "Komunitas Kampar Berbagi Bagikan Ratusan Paket Bahan Pokok untuk Masyarakat Miskin ",
      description: "18 Juli 2025",
      image:
        "https://rumah-yatim.org/_next/image?url=https%3A%2F%2Fstoragev2.universa.vip%2Fassets%2F11d415b5-681a-4a0f-abf6-72749aba34d0&w=256&q=75",
    },
  ];
  return (
    <div className="space-y-5">
      <ImageSlider />
      <Category />
      <Banner />
      <News items={demo} />
      <Recomend />
      <Donations />
      <Doa />
    </div>
  );
}
