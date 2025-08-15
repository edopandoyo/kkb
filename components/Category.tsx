import Image from "next/image";
import Link from "next/link";
import React from "react";

export default function Category() {
  return (
    <div className="w-full flex justify-between px-14 py-5">
      <Link className="flex flex-col items-center space-y-2" href="#">
        <Image src="/infak.png" width={40} height={40} alt="donation icon" />
        <p className="text-xs">Zakat</p>
      </Link>
      <Link href="#" className="flex flex-col items-center space-y-2">
        <Image src="/donation.png" width={40} height={40} alt="donation icon" />
        <p className="text-xs">Infak/Sedekah</p>
      </Link>
      <Link href="#" className="flex flex-col items-center space-y-2">
        <Image src="/love.png" width={40} height={40} alt="donation icon" />
        <p className="text-xs">Orta</p>
      </Link>
    </div>
  );
}
