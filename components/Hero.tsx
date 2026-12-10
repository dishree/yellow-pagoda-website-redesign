import { useTranslations } from "next-intl";
import Image from "next/image";
import { BOOKING_HREF } from "../lib/navigation";
import ButtonLink from "./ButtonLink";

export default function Hero() {
  const t = useTranslations("Home.hero");

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative flex min-h-[80svh] items-end text-ivory"
    >
      <Image
        src="/images/hotel-exterior.jpg"
        alt={t("imageAlt")}
        fill
        preload
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-linear-to-t from-heritage via-heritage/50 to-transparent" />
      <div className="relative mx-auto w-full max-w-7xl px-5 pb-16 lg:px-10">
        <p className="text-xs uppercase tracking-[0.2em]">{t("eyebrow")}</p>
        <h1 id="hero-heading" className="mt-4 font-serif text-6xl leading-none lg:text-8xl">
          {t("titleLead")} <em className="block">{t("titleEmphasis")}</em>
        </h1>
        <p className="my-6 max-w-sm">{t("tagline")}</p>
        <ButtonLink href={BOOKING_HREF} variant="gold">
          {t("cta")}
        </ButtonLink>
      </div>
    </section>
  );
}