import Image from "next/image";
import React from "react";

export default function Banner() {
  return (
    <div className="w-full h-[180px] relative">
      <Image
        src="https://rumah-yatim.org/_next/image?url=https%3A%2F%2Fstoragev2.universa.vip%2Fassets%2Fb03eb793-fb14-4ea7-a7a2-ac97444389fb&w=1080&q=75"
        fill
        alt="banner"
        className="object-cover rounded-xl"
      />
    </div>
  );
}
