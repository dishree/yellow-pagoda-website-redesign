import { useTranslations } from "next-intl";
import ButtonLink from "../ButtonLink";
import { Eyebrow } from "../ui/Eyebrow";
import { Em, Heading } from "../ui/Heading";

export default function FinalCta() {
  const t = useTranslations("Home.finalCta");

  return (
    <section className="station bg-gold">
      <div className="mx-auto max-w-[1440px] px-5 py-20 lg:px-20 lg:py-24">
        <Eyebrow tone="ink">{t("eyebrow")}</Eyebrow>
        <Heading className="mt-10 text-6xl lg:text-[96px]">{t("titleA")} <Em>{t("titleEm")}</Em></Heading>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href="/book">{t("book")}</ButtonLink>
          <ButtonLink href="/events/enquire">{t("enquire")}</ButtonLink>
        </div>
      </div>
    </section>
  );
}
