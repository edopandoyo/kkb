import { Avatar, Divider } from "@heroui/react";
import React from "react";
import { FaHeart } from "react-icons/fa";

export default function Doa() {
  const data = [
    {
      nama: "Hamba Allah",
      donasi: "Sedekah untuk anak yatim",
      doa: "Bismillah. Ya Allah jdkan setiap rezeki yg aku terima bernilai berkah & rahmat drMu. Ckpi kebutuhanku, jauhkan dr hutang2 yg dpt mencelakai. Lindungi dr keburukan dan niat buruk org2. Jdkn sgla yg sulit jd mudah, berikan jodoh yg baik.",
    },
    {
      nama: "Agus",
      donasi: "Sedekah untuk pengaadan air bersih",
      doa: "Bismillah sholli ala muhammad alhamdulilah ya alloh ya mujib mudahkan rezeki dan jalan bayu panji laksamana segara tirta bin sunardi dengan srieni astuti binti jari untuk menikah di tahun 2025. aamiin ya rabbal alamin",
    },
    {
      nama: "Pratiwi Wahyu Nurhayati",
      donasi: "Sedekah Makanan Bergizi",
      doa: "semoga dapat membantu adik aduk disana dan mohon doanya agar saya segera mendapatkan pekerjaan yang lebih bail dari sebelumnya dan segera dipertemukan dengab jodohnya, aamin yaa allah",
    },
  ];
  return (
    <div className="bg-slate-100 p-5 space-y-5 rounded-xl">
      <p className="font-bold">Doa-doa #OrangBaik</p>
      {data.length &&
        data.map((item, index) => (
          <div
            key={index}
            className="bg-white p-5 rounded-xl drop-shadow space-y-3"
          >
            <div className="flex gap-3">
              <Avatar />
              <div className="">
                <p className="text-blue-800">{item.nama}</p>
                <p className="text-xs text-slate-500">{item.donasi}</p>
              </div>
            </div>
            <Divider />
            <p className="text-sm text-slate-500">{item.doa}</p>
            <Divider />
            <div className="text-center text-sm flex justify-center gap-3 items-center">
              <FaHeart className="text-slate-300" />
              <p className="flex w-fit">Amin</p>
            </div>
          </div>
        ))}
    </div>
  );
}
