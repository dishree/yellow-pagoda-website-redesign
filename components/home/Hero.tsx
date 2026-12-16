import Image from "next/image";
import { useTranslations } from "next-intl";
import ButtonLink from "../ButtonLink";
import { Eyebrow } from "../ui/Eyebrow";
import { Em, Heading } from "../ui/Heading";

export default function Hero() {
  const t = useTranslations("Home.hero");

  return (
    <section className="station relative flex min-h-[560px] items-end overflow-hidden bg-heritage text-ivory lg:min-h-[calc(100svh-80px)]">
      <Image src="/images/hotel-exterior.jpg" alt="" fill priority sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-linear-to-t from-heritage/90 via-heritage/25 to-heritage/10" aria-hidden />
      <div className="relative mx-auto w-full max-w-[1440px] px-5 pb-12 lg:px-20 lg:pb-16">
        <Eyebrow tone="ink" className="mb-6 !text-ivory/90">{t("eyebrow")}</Eyebrow>
        <Heading as="h1" className="text-[64px] sm:text-[96px] lg:text-[148px] lg:leading-[0.98]">
          {t("titleA")} <br /><Em>{t("titleB")}</Em>
        </Heading>
        <div className="mt-8 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-sm leading-relaxed">{t("sub1")}<br />{t("sub2")}</p>
            <ButtonLink href="/book" variant="gold" className="mt-6">{t("cta")}</ButtonLink>
          </div>
          <p className="text-[10px] uppercase tracking-[0.2em]">{t("place")}</p>
        </div>
      </div>
    </section>
  );
}
