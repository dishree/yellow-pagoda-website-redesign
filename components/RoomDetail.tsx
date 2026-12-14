import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";
import { BOOKING_HREF, EVENT_ENQUIRY_HREF } from "../lib/navigation";
import { localize, type Room } from "../lib/rooms";
import ButtonLink from "./ButtonLink";
import PageHero from "./PageHero";

export default function RoomDetail({ room }: { room: Room }) {
  const t = useTranslations("Stay");
  const locale = useLocale();
  const name = localize(room.name, locale);
  const { details } = room;

  // Only confirmed details are shown
  const facts: [string, string][] = [];
  if (details?.sizeSqm) facts.push([t("size"), t("sizeValue", { size: details.sizeSqm })]);
  if (details?.maxGuests) facts.push([t("occupancy"), t("occupancyValue", { count: details.maxGuests })]);
  if (details?.beds) facts.push([t("beds"), localize(details.beds, locale)]);

  return (
    <>
      <PageHero
        eyebrow={`${t("breadcrumb")} / ${name}`}
        title={name}
        intro={t("detailIntro")}
      />

      <div className="pagoda-top relative aspect-4/3 lg:aspect-21/9">
        <Image
          src={room.image}
          alt={t("imageAlt", { name })}
          fill
          preload
          sizes="100vw"
          className="object-cover"
        />
      </div>

      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 lg:grid-cols-[1fr_22rem] lg:px-10 lg:py-24">
        <section aria-labelledby="room-heading">
          <p className="text-xs uppercase tracking-[0.2em] text-oxblood">{t("yourRoom")}</p>
          <h2 id="room-heading" className="mt-3 font-serif text-4xl lg:text-5xl">
            {t("settleIn")}
          </h2>
          <p className="my-6 max-w-2xl leading-relaxed">{localize(room.summary, locale)}</p>

          {room.features.length > 0 && (
            <>
              <h3 className="font-serif text-2xl">{t("featuresHeading")}</h3>
              <ul className="my-4 space-y-2">
                {room.features.map((feature) => (
                  <li key={feature.en}>— {localize(feature, locale)}</li>
                ))}
              </ul>
            </>
          )}

          {facts.length > 0 ? (
            <>
              <h3 className="mt-8 font-serif text-2xl">{t("detailsHeading")}</h3>
              <dl className="mt-4 grid max-w-md grid-cols-[auto_1fr] gap-x-8 gap-y-2">
                {facts.map(([label, value]) => (
                  <div key={label} className="contents">
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            </>
          ) : (
            <p className="mt-6 text-sm">{t("toBeConfirmed")}</p>
          )}
        </section>

        <aside aria-labelledby="plan-heading" className="h-fit bg-sand p-8">
          <p className="text-xs uppercase tracking-[0.2em] text-oxblood">{t("planEyebrow")}</p>
          <h2 id="plan-heading" className="mt-3 font-serif text-3xl">{t("planTitle")}</h2>
          <p className="my-5 text-sm">{t("planText")}</p>
          <div className="flex flex-col items-start gap-3">
            <ButtonLink href={BOOKING_HREF}>{t("checkDates")}</ButtonLink>
            <ButtonLink href="/stay">{t("allRooms")}</ButtonLink>
          </div>
          <p className="mb-4 mt-8 text-sm">{t("eventNote")}</p>
          <ButtonLink href={EVENT_ENQUIRY_HREF}>{t("planEvent")}</ButtonLink>
        </aside>
      </div>
    </>
  );
}