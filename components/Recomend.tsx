"use client";
import { Button, Divider, Progress } from "@heroui/react";
import Image from "next/image";
import React from "react";
import { FaChevronRight } from "react-icons/fa";

export default function Recomend() {
  const data = [
    {
      img: "https://kitabisa.com/_next/image?url=https%3A%2F%2Fimgix.kitabisa.com%2Fa7a6f161-c662-4994-945a-955464264daa.jpg%3Fauto%3Dformat%26fm%3Dpjpg%26ch%3DWidth%2CDPR%2CSave-Data%2CViewport-Width&w=256&q=75",
      title: "Bersama BAZNAS, Bantu Sesama Bangkit dari Bencana",
      terkumpul: "320.556.125",
      progress: 69,
      hari: "29",
    },
    {
      img: "https://kitabisa.com/_next/image?url=https%3A%2F%2Fimgix.kitabisa.com%2Fmaster%2F7b58d810-796a-11f0-996c-7a8cfac59cc6_3576147FAAA5A817.png%3Fauto%3Dformat%26fm%3Dpjpg%26ch%3DWidth%2CDPR%2CSave-Data%2CViewport-Width&w=256&q=75",
      title: "Bantu HAFIZH Cilik Penuhi Kebutuhan Makan",
      terkumpul: "756.300",
      progress: 12,
      hari: "63",
    },
    {
      img: "https://kitabisa.com/_next/image?url=https%3A%2F%2Fimgix.kitabisa.com%2Fmaster%2Fba8aa653-7986-11f0-996c-7a8cfac59cc6_BFF889C18EB7C70D.png%3Fauto%3Dformat%26fm%3Dpjpg%26ch%3DWidth%2CDPR%2CSave-Data%2CViewport-Width&w=256&q=75",
      title: "Sedekah Jariyah Patungan Quran Braile",
      terkumpul: "3.452.900",
      progress: 38,
      hari: "12",
    },
  ];
  return (
    <div className="w-full bg-gradient-to-t from-slate-100 to-white/0 rounded-xl my-5 p-3 space-y-5">
      <p className="bg-green-100 font-bold px-3 py-1 rounded-xl w-fit">
        Rekomendasi
      </p>
      {data.length &&
        data.map((item, index) => (
          <div key={index} className="space-y-3">
            <div className="flex gap-3">
              <div className="w-5/12 relative h-[100px]">
                <Image
                  alt=""
                  fill
                  className="object-cover rounded-lg"
                  src={item.img}
                />
              </div>
              <div className="w-7/12 text-sm space-y-2">
                <p className="font-bold">{item.title}</p>
                <Progress
                  aria-label="Loading..."
                  className="max-w-md h-1"
                  value={item.progress}
                />
                <div className="flex justify-between">
                  <div className="">
                    <p className="text-xs">Terkumpul</p>
                    <p className="font-bold">Rp.{item.terkumpul}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs">Sisa hari</p>
                    <p className="font-bold">{item.hari}</p>
                  </div>
                </div>
              </div>
            </div>
            <Divider />
          </div>
        ))}
      <div className="text-center">
        <Button variant="flat" color="primary">
          Lihat semua <FaChevronRight />
        </Button>
      </div>
    </div>
  );
}
