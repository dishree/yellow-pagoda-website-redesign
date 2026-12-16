import Image from "next/image";
import { useTranslations } from "next-intl";
import ButtonLink from "../ButtonLink";
import { Eyebrow } from "../ui/Eyebrow";
import { Em, Heading } from "../ui/Heading";

export default function Dining() {
  const t = useTranslations("Home.dining");

  return (
    <section className="station mx-auto max-w-[1440px] px-5 py-20 lg:px-20 lg:py-28">
      <Eyebrow>03 / {t("eyebrow")}</Eyebrow>
      <Heading className="mt-10 text-6xl lg:text-[96px]">
        {t("titleA")}<br />{t("titleB")} <Em>{t("titleEm")}</Em> {t("titleC")}
      </Heading>
      <div className="mt-14 grid gap-6 lg:grid-cols-[1.9fr_1fr]">
        <div className="relative aspect-[1.5] overflow-hidden lg:mt-10">
          <Image src="/images/kailash-restaurant.jpg" alt={t("altRestaurant")} fill sizes="(min-width:1024px) 60vw, 100vw" className="object-cover" />
        </div>
        <div className="relative hidden aspect-[0.8] overflow-hidden lg:block">
          <Image src="/images/bar.jpg" alt={t("altBar")} fill sizes="30vw" className="object-cover" />
        </div>
      </div>
      <div className="mt-10 flex flex-wrap items-center gap-x-16 gap-y-6">
        <p className="max-w-sm text-xs leading-relaxed text-heritage/80">{t("body")}</p>
        <ButtonLink href="/dining">{t("cta")}</ButtonLink>
      </div>
    </section>
  );
}
