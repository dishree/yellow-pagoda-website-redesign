import { useTranslations } from "next-intl";
import EventHalls from "./EventHalls";
import { Link } from "../../i18n/navigation";
import ButtonLink from "../ButtonLink";
import { Eyebrow } from "../ui/Eyebrow";
import { Em, Heading } from "../ui/Heading";

const halls = ["shashikala", "ganesh", "everest"] as const;

export default function Events() {
  const t = useTranslations("Home.events");

  return (
    <section className="station bg-oxblood text-ivory">
      <div className="mx-auto max-w-[1440px] px-5 py-16 lg:px-20 lg:py-24">
        <Eyebrow tone="gold">02 / {t("eyebrow")}</Eyebrow>
        <Heading className="mt-10 text-6xl lg:text-[96px]">
          {t("titleA")}<br />{t("titleB")} <Em>{t("titleEm")}</Em> {t("titleC")}
        </Heading>
        <div className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-6">
          <p className="max-w-md text-sm leading-relaxed">{t("body")}</p>
          <ButtonLink href="/events/enquire" variant="gold">{t("cta")}</ButtonLink>
          <Link href="/events/enquire" className="text-xs hover:underline">{t("have")} →</Link>
        </div>
        <EventHalls
          image="/images/shashikala-smriti-hall.jpg"
          alt={t("alt")}
          halls={halls.map((k) => t(`halls.${k}`))}
        />
      </div>
    </section>
  );
}
