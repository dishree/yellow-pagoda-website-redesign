import { useTranslations } from "next-intl";
import ButtonLink from "../ButtonLink";
import { Eyebrow } from "../ui/Eyebrow";
import { Heading } from "../ui/Heading";

const items = ["arrive", "connected", "valley"] as const;

export default function Services() {
  const t = useTranslations("Home.services");

  return (
    <section className="station bg-sand">
      <div className="mx-auto max-w-[1440px] px-5 py-16 lg:px-20 lg:py-20">
        <Eyebrow>04 / {t("eyebrow")}</Eyebrow>
        <Heading className="mt-5 text-4xl lg:text-5xl">{t("title")}</Heading>
        <ol className="mt-10 grid gap-8 md:grid-cols-3">
          {items.map((k, i) => (
            <li key={k} className="border-t border-heritage/30 pt-3">
              <p className="text-[10px] text-oxblood">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-5 font-serif text-2xl">{t(`items.${k}.title`)}</h3>
              <p className="mt-3 text-xs leading-relaxed text-heritage/75">{t(`items.${k}.body`)}</p>
            </li>
          ))}
        </ol>
        <ButtonLink href="/contact" className="mt-10">{t("cta")}</ButtonLink>
      </div>
    </section>
  );
}
