import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import PageHero from "../../../components/PageHero";
import RoomCard from "../../../components/RoomCard";
import RoomRow from "../../../components/RoomRow";
import { ROOMS } from "../../../lib/rooms";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/stay">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Stay" });
  return { title: t("metaTitle"), description: t("metaDescription") };
}

export default function StayPage() {
  const t = useTranslations("Stay");
  const featured = ROOMS.filter((room) => room.featured);
  const others = ROOMS.filter((room) => !room.featured);

  return (
    <>
      <PageHero
        eyebrow={t("eyebrow")}
        title={t("titleLead")}
        emphasis={t("titleEmphasis")}
        intro={t("intro")}
      />
      <div className="mx-auto max-w-7xl px-5 py-16 lg:px-10 lg:py-24">
        <h2 className="text-xs uppercase tracking-[0.2em] text-oxblood">
          {t("collection", { count: ROOMS.length })}
        </h2>
        <ul className="mt-8 grid gap-10 lg:grid-cols-3">
          {featured.map((room) => (
            <RoomCard key={room.slug} room={room} />
          ))}
        </ul>

        <h2 className="mt-20 font-serif text-4xl">{t("moreWays")}</h2>
        <ul className="mt-8 border-b border-heritage/20">
          {others.map((room) => (
            <RoomRow key={room.slug} room={room} />
          ))}
        </ul>
        <p className="mt-10 text-sm">{t("disclaimer")}</p>
      </div>
    </>
  );
}