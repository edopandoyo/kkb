import Image from "next/image";
import React from "react";

export default function Logo({
  width = 40,
  height = 40,
}: {
  width?: number;
  height?: number;
}) {
  return <Image src="/logo.png" width={width} height={height} alt="logo" />;
}
