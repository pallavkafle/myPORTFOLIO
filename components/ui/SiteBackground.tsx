"use client";

import Image from "next/image";

export default function SiteBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#14181f]">
      <Image
        src="/images/background.webp"
        alt=""
        fill
        priority
        quality={85}
        sizes="100vw"
        className="object-cover object-[center_30%]"
      />
      {/* Cool neutral slate overlay, keeps the peaks crisp */}
      <div className="absolute inset-0 bg-[#14181F]/75" />
      {/* Soft fade at the bottom so the footer blends in */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#14181F]/85" />
    </div>
  );
}