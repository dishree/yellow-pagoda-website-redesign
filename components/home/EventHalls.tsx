"use client";

import Image from "next/image";
import { useState } from "react";

type Props = { image: string; alt: string; halls: string[] };

export default function EventHalls({ image, alt, halls }: Props) {
  const [active, setActive] = useState(0);

  return (
    <div className="mt-14">
      <div className="relative aspect-[2.2] overflow-hidden">
        <Image src={image} alt={alt} fill sizes="(min-width:1440px) 1280px, 100vw" className="object-cover" />
        <div className="absolute inset-0 bg-linear-to-t from-oxblood/80 to-transparent" aria-hidden />
        <div className="absolute bottom-6 left-6 lg:bottom-8 lg:left-8">
          <p className="text-[10px] tracking-widest text-gold">{String(active + 1).padStart(2, "0")} / {String(halls.length).padStart(2, "0")}</p>
          <p className="font-serif text-3xl lg:text-4xl">{halls[active]}</p>
        </div>
      </div>
      <div role="tablist" className="mt-5 grid gap-6 sm:grid-cols-3">
        {halls.map((name, i) => (
          <button
            key={name}
            role="tab"
            type="button"
            aria-selected={i === active}
            onClick={() => setActive(i)}
            className={`border-b-2 pb-3 text-left text-xs transition-colors ${i === active ? "border-gold text-gold" : "border-ivory/80 text-ivory hover:text-gold"}`}
          >
            {name}
          </button>
        ))}
      </div>
    </div>
  );
}
