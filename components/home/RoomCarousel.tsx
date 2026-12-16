"use client";

import Image from "next/image";
import { useState } from "react";
import ButtonLink from "../ButtonLink";
import { Eyebrow } from "../ui/Eyebrow";
import { Em, Heading } from "../ui/Heading";

type Slide = { image: string; href: string; nameA: string; nameEm: string; blurb: string; alt: string };
type Labels = { eyebrow: string; signature: string; view: string; prev: string; next: string; drag: string };

const pad = (n: number) => String(n).padStart(2, "0");
const arrow = "flex h-10 w-10 items-center justify-center border border-ivory/70 text-ivory transition-colors hover:bg-ivory hover:text-heritage focus-visible:outline-2 focus-visible:outline-gold";

export default function RoomCarousel({ slides, labels }: { slides: Slide[]; labels: Labels }) {
  const [index, setIndex] = useState(0);
  const go = (d: number) => setIndex((i) => (i + d + slides.length) % slides.length);
  const s = slides[index];

  return (
    <section className="station bg-heritage text-ivory" aria-roledescription="carousel">
      <div className="mx-auto max-w-[1440px] px-5 py-16 lg:px-20 lg:py-20">
        <Eyebrow tone="gold">{labels.eyebrow} / {pad(index + 1)} — {pad(slides.length)}</Eyebrow>
        <Heading className="mt-4 text-6xl lg:text-[84px]" key={s.nameA}>
          {s.nameA} <Em>{s.nameEm}</Em>
        </Heading>
        <div className="mt-8 grid gap-10 lg:mt-0 lg:grid-cols-[0.45fr_1fr]">
          <div className="flex flex-col justify-between lg:pt-28">
            <div>
              <Eyebrow tone="gold">{labels.signature}</Eyebrow>
              <p className="mt-5 max-w-xs text-sm leading-relaxed">{s.blurb}</p>
              <ButtonLink href={s.href} variant="gold" className="mt-8 h-10 px-5">{labels.view}</ButtonLink>
            </div>
            <p className="mt-10 text-xs lg:mt-0" aria-live="polite">{pad(index + 1)} / {pad(slides.length)}</p>
          </div>
          <div>
            <div className="relative aspect-[1.6] overflow-hidden">
              <Image src={s.image} alt={s.alt} fill sizes="(min-width:1024px) 60vw, 100vw" className="object-cover" />
            </div>
            <div className="mt-4 flex items-center justify-end gap-4 text-xs">
              <span>{labels.drag}</span>
              <button type="button" aria-label={labels.prev} onClick={() => go(-1)} className={arrow}>←</button>
              <button type="button" aria-label={labels.next} onClick={() => go(1)} className={arrow}>→</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
