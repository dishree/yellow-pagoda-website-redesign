import { useLocale, useTranslations } from "next-intl";
import { localize, type Room } from "../lib/rooms";
import ButtonLink from "./ButtonLink";

export default function RoomRow({ room }: { room: Room }) {
  const t = useTranslations("Stay");
  const locale = useLocale();
  const name = localize(room.name, locale);

  return (
    <li className="flex flex-col gap-4 border-t border-heritage/20 py-8 lg:flex-row lg:items-center lg:justify-between">
      <div>
        <h3 className="font-serif text-3xl">{name}</h3>
        <p className="mt-2 max-w-3xl">{localize(room.summary, locale)}</p>
      </div>
      <ButtonLink href={`/stay/${room.slug}`}>
        {t("viewRoom")}
        <span className="sr-only">: {name}</span>
      </ButtonLink>
    </li>
  );
}