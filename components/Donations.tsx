"use client";
import { Card, CardHeader, Progress } from "@heroui/react";
import React from "react";

export default function Donations() {
  const items = [
    {
      id: "1",
      title: "Pahala Jariyah: Sedekah Aqiqah untuk Anak Yatim",
      image:
        "https://kitabisa.com/_next/image?url=https%3A%2F%2Fimgix.kitabisa.com%2F9ea3d355-37d1-4de6-a54e-61dade2c710f.jpg%3Fauto%3Dformat%26fm%3Dpjpg%26ch%3DWidth%2CDPR%2CSave-Data%2CViewport-Width&w=256&q=75",
      terkumpul: "68.724.500",
      progress: 89,
    },
    {
      id: "2",
      title: "Sedekah Subuh Bantu UMKM, Berkah Berlimpah",
      image:
        "https://kitabisa.com/_next/image?url=https%3A%2F%2Fimgix.kitabisa.com%2F6e8930cd-3d45-4485-bd48-eb7d167b09a0.jpg%3Fauto%3Dformat%26fm%3Dpjpg%26ch%3DWidth%2CDPR%2CSave-Data%2CViewport-Width&w=256&q=75",
      terkumpul: "89.300.210",
      progress: 56,
    },
    {
      id: "3",
      title: "Tabung Pahala Sedekah Quran Pelosok Nusantara",
      image:
        "https://kitabisa.com/_next/image?url=https%3A%2F%2Fimgix.kitabisa.com%2F9caddfb2-419c-4128-8ebd-e6669ae6847f.jpg%3Fauto%3Dformat%26fm%3Dpjpg%26ch%3DWidth%2CDPR%2CSave-Data%2CViewport-Width&w=256&q=75",
      terkumpul: "18.450.900",
      progress: 23,
    },
    {
      id: "4",
      title: "Kejar Pahalanya: Bantu 100+ Pasien Dhuafa Berobat!",
      image:
        "https://kitabisa.com/_next/image?url=https%3A%2F%2Fimgix.kitabisa.com%2F489c1fac-60eb-4a32-bd9e-438c97abd877.jpg%3Fauto%3Dformat%26fm%3Dpjpg%26ch%3DWidth%2CDPR%2CSave-Data%2CViewport-Width&w=256&q=75",
      terkumpul: "18.450.900",
      progress: 23,
    },
    {
      id: "5",
      title: "Alirkan Kebaikan dan Pahala lewat Sedekah Air Bersih",
      image:
        "https://kitabisa.com/_next/image?url=https%3A%2F%2Fimgix.kitabisa.com%2Fb46a53e8-8af3-4f98-aad9-ae214e4e0997.jpg%3Fauto%3Dformat%26fm%3Dpjpg%26ch%3DWidth%2CDPR%2CSave-Data%2CViewport-Width&w=256&q=75",
      terkumpul: "48.120.900",
      progress: 68,
    },
  ];
  return (
    <div className={`py-5`}>
      <p className="font-bold mb-3">Donasi</p>
      <div
        className="
          flex gap-4 overflow-x-auto scroll-smooth py-3
        "
        aria-label="Horizontal card scroller"
      >
        {items.map((item) => (
          <Card key={item.id} isHoverable className="snap-start shrink-0">
            {item.image && (
              <img
                src={item.image}
                alt={item.title}
                className="h-40 w-full object-cover"
              />
            )}

            <CardHeader className="min-w-0">
              <div className="space-y-2">
                <p className="line-clamp-2 text-base font-semibold leading-tight max-w-[280px]">
                  {item.title}
                </p>
                <p className="text-xs">
                  Tersedia{" "}
                  <span className="text-sm font-bold text-green-600">
                    {item.terkumpul}
                  </span>
                </p>
                <Progress
                  aria-label="progress"
                  className="max-w-md h-1"
                  value={item.progress}
                />
              </div>
            </CardHeader>
          </Card>
        ))}
      </div>
    </div>
  );
}
