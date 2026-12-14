import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";
import { localize, type Room } from "../lib/rooms";
import ButtonLink from "./ButtonLink";

export default function RoomCard({ room }: { room: Room }) {
  const t = useTranslations("Stay");
  const locale = useLocale();
  const name = localize(room.name, locale);

  return (
    <li>
      <div className="relative aspect-4/3">
        <Image
          src={room.image}
          alt={t("imageAlt", { name })}
          fill
          sizes="(min-width: 1024px) 33vw, 100vw"
          className="object-cover"
        />
      </div>
      <h3 className="mt-5 font-serif text-3xl">{name}</h3>
      <p className="my-4">{localize(room.summary, locale)}</p>
      <ButtonLink href={`/stay/${room.slug}`}>
        {t("discoverRoom")}
        <span className="sr-only">: {name}</span>
      </ButtonLink>
    </li>
  );
}