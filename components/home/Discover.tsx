import { useTranslations } from "next-intl";
import ButtonLink from "../ButtonLink";
import { Eyebrow } from "../ui/Eyebrow";
import { Heading } from "../ui/Heading";

const places = ["thamel", "durbar", "swayambhu"] as const;

export default function Discover() {
  const t = useTranslations("Home.discover");

  return (
    <section className="station mx-auto grid max-w-[1440px] gap-14 px-5 py-20 lg:grid-cols-2 lg:px-20 lg:py-24">
      <div>
        <Eyebrow>05 / {t("eyebrow")}</Eyebrow>
        <Heading className="mt-6 text-5xl lg:text-[64px]">{t("titleA")}<br />{t("titleB")}</Heading>
        <p className="mt-6 max-w-md text-sm leading-relaxed">{t("body")}</p>
        <ButtonLink href="/discover" className="mt-8">{t("cta")}</ButtonLink>
      </div>
      <ol className="border-t border-heritage/30 lg:mt-1">
        {places.map((k, i) => (
          <li key={k} className="grid grid-cols-[2rem_1fr] gap-2 border-b border-heritage/30 py-5">
            <span className="pt-2 text-[10px] text-oxblood">{String(i + 1).padStart(2, "0")}</span>
            <div>
              <p className="font-serif text-2xl">{t(`places.${k}.name`)}</p>
              <p className="mt-1 text-xs text-heritage/75">{t(`places.${k}.note`)}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
