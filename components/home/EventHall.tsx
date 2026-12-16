"use client";

import { useTranslations } from "next-intl";
import Image from "next/image";
import { useState } from "react";
import { EVENT_ENQUIRY_HREF } from "../../lib/navigation";
import ButtonLink from "../ButtonLink";

const HALLS = ["shashikala", "ganesh", "everest"] as const;

export default function EventHalls() {
  const t = useTranslations("HomePage.events");
  const [hall, setHall] = useState<(typeof HALLS)[number]>("shashikala");

  return (
    <section className="flex flex-col justify-center bg-oxblood px-5 py-10 text-ivory lg:min-h-[calc(100svh-5rem)] lg:px-16">
      <h2 className="font-serif text-5xl lg:text-6xl">{t("title")}</h2>
      <div className="my-5 flex flex-wrap items-center gap-6">
        <p className="max-w-md">{t("text")}</p>
        <ButtonLink href={EVENT_ENQUIRY_HREF} variant="gold">{t("cta")}</ButtonLink>
      </div>
      <div className="relative h-[40svh] min-h-64 bg-heritage">
        {hall === "shashikala" ? (
          <Image
            src="/images/shashikala-smriti-hall.jpg"
            alt={t("halls.shashikala")}
            fill
            sizes="100vw"
            className="object-cover"
          />
        ) : (
          <p className="absolute inset-0 grid place-content-center text-gold">{t("pending")}</p>
        )}
      </div>
      <div className="mt-3 grid grid-cols-3 gap-4">
        {HALLS.map((key) => (
          <button
            key={key}
            type="button"
            aria-pressed={hall === key}
            onClick={() => setHall(key)}
            className="border-b-2 border-ivory/30 py-2 text-left text-sm aria-pressed:border-gold aria-pressed:text-gold"
          >
            {t(`halls.${key}`)}
          </button>
        ))}
      </div>
    </section>
  );
}