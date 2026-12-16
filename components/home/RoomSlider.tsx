"use client";

import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";
import { useRef, useState } from "react";
import { localize, ROOMS } from "../../lib/rooms";
import ButtonLink from "../ButtonLink";

const featured = ROOMS.filter((room) => room.featured);

export default function RoomSlider() {
  const t = useTranslations("HomePage.rooms");
  const locale = useLocale();
  const [index, setIndex] = useState(0);
  const startX = useRef(0);
  const room = featured[index];
  const go = (step: number) =>
    setIndex((i) => (i + step + featured.length) % featured.length);
  const arrow = "size-11 border border-gold hover:bg-gold hover:text-heritage";

  return (
    <section className="flex flex-col justify-center bg-heritage text-ivory lg:min-h-[calc(100svh-5rem)]">
      <div className="flex flex-wrap items-center justify-between gap-4 bg-ivory px-5 py-6 text-heritage lg:px-16">
        <h2 className="font-serif text-4xl lg:text-5xl">{t("title")}</h2>
        <ButtonLink href="/stay" variant="dark">{t("all")}</ButtonLink>
      </div>
      <div className="grid flex-1 items-center gap-8 px-5 py-8 lg:grid-cols-[1fr_2fr] lg:px-16">
        <div>
          <h3 className="font-serif text-5xl lg:text-6xl">{localize(room.name, locale)}</h3>
          <p className="my-6 max-w-md">{localize(room.summary, locale)}</p>
          <ButtonLink href={`/stay/${room.slug}`} variant="gold">{t("view")}</ButtonLink>
        </div>
        <div>
          <div
            className="relative h-[44svh] min-h-64 cursor-grab touch-pan-y select-none"
            onPointerDown={(e) => { startX.current = e.clientX; }}
            onPointerUp={(e) => {
              const moved = e.clientX - startX.current;
              if (Math.abs(moved) > 40) go(moved < 0 ? 1 : -1);
            }}
          >
            <Image
              key={room.slug}
              src={`/images/rooms/${room.slug}.jpg`}
              alt={localize(room.name, locale)}
              fill
              sizes="(min-width: 1024px) 66vw, 100vw"
              draggable={false}
              className="object-cover"
            />
          </div>
          <div className="mt-4 flex items-center gap-3">
            <p className="mr-auto text-sm">{index + 1} / {featured.length}</p>
            <button type="button" className={arrow} aria-label={t("previous")} onClick={() => go(-1)}>←</button>
            <button type="button" className={arrow} aria-label={t("next")} onClick={() => go(1)}>→</button>
          </div>
        </div>
      </div>
    </section>
  );
}