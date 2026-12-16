import Image from "next/image";
import { useTranslations } from "next-intl";
import ButtonLink from "../ButtonLink";
import { Eyebrow } from "../ui/Eyebrow";
import { Em, Heading } from "../ui/Heading";

export default function Story() {
  const t = useTranslations("Home.story");

  return (
    <section className="station mx-auto max-w-[1440px] px-5 py-20 lg:px-20 lg:py-28">
      <Eyebrow>{t("eyebrow")}</Eyebrow>
      <Heading className="mt-8 text-5xl sm:text-6xl lg:text-[84px]">
        {t("titleA")} <Em>{t("titleEm")}</Em><br />{t("titleB")}
      </Heading>
      <div className="mt-14 grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="self-end">
          <p className="font-serif text-[120px] font-light leading-[0.85] text-oxblood lg:text-[150px]" aria-label={t("year")}>
            {t("year")}
          </p>
          <p className="mt-6 max-w-sm text-sm leading-relaxed">{t("p1")}</p>
          <p className="mt-5 max-w-sm text-xs leading-relaxed text-heritage/70">{t("p2")}</p>
          <ButtonLink href="/our-story" className="mt-8">{t("cta")}</ButtonLink>
          <p className="mt-8 text-[10px] uppercase tracking-[0.2em] text-heritage/60">{t("established")}</p>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden lg:aspect-[1.45]">
          <Image src="/images/hotel-entrance.jpg" alt={t("alt")} fill sizes="(min-width:1024px) 60vw, 100vw" className="object-cover" />
        </div>
      </div>
    </section>
  );
}
