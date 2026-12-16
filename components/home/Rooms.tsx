import { useTranslations } from "next-intl";
import ButtonLink from "../ButtonLink";
import { Heading } from "../ui/Heading";
import RoomCarousel from "./RoomCarousel";

const rooms = [
  { key: "pagoda", image: "/images/pagoda-suite.jpg", href: "/stay" },
  { key: "business", image: "/images/business-suite.jpg", href: "/stay" },
  { key: "twin", image: "/images/deluxe-twin.jpg", href: "/stay" },
] as const;

export default function Rooms() {
  const t = useTranslations("Home.rooms");
  const slides = rooms.map((r) => ({
    image: r.image,
    href: r.href,
    nameA: t(`items.${r.key}.nameA`),
    nameEm: t(`items.${r.key}.nameEm`),
    blurb: t(`items.${r.key}.blurb`),
    alt: t(`items.${r.key}.alt`),
  }));

  return (
    <>
      <section className="station mx-auto flex max-w-[1440px] flex-wrap items-end justify-between gap-8 px-5 pb-16 pt-12 lg:px-20 lg:pb-20">
        <Heading className="max-w-xl text-5xl lg:text-[64px]">{t("title")}</Heading>
        <ButtonLink href="/stay">{t("all")}</ButtonLink>
      </section>
      <RoomCarousel
        slides={slides}
        labels={{ eyebrow: t("eyebrow"), signature: t("signature"), view: t("view"), prev: t("prev"), next: t("next"), drag: t("drag") }}
      />
    </>
  );
}
