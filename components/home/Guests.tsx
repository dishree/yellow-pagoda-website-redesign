import { useTranslations } from "next-intl";
import { Eyebrow } from "../ui/Eyebrow";
import { Em, Heading } from "../ui/Heading";

export default function Guests() {
  const t = useTranslations("Home.guests");

  return (
    <section className="station bg-sand">
      <figure className="mx-auto max-w-[1440px] px-5 py-16 lg:px-20 lg:py-20">
        <Eyebrow>{t("eyebrow")}</Eyebrow>
        <blockquote>
          <Heading className="mt-8 max-w-4xl text-4xl lg:text-[64px]">
            {t("quoteA")} <Em>{t("quoteEm")}</Em> {t("quoteB")}
          </Heading>
        </blockquote>
        <figcaption className="mt-8 text-xs">{t("author")}</figcaption>
        <p className="mt-6 text-[11px] text-heritage/70">{t("note")}</p>
      </figure>
    </section>
  );
}
