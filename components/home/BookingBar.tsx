import { useTranslations } from "next-intl";
import { BOOKING_HREF } from "../../lib/navigation";
import ButtonLink from "../ButtonLink";

export default function BookingBar() {
  const t = useTranslations("HomePage.booking");
  const field = "block w-full border-b border-gold bg-transparent py-2 text-sm";

  return (
    <div className="flex flex-wrap items-end gap-6 bg-sand px-5 py-5 lg:px-16">
      <p className="font-serif text-2xl">{t("title")}</p>
      <label className="min-w-36 flex-1 text-xs uppercase tracking-widest">
        {t("checkIn")}
        <input type="date" className={field} />
      </label>
      <label className="min-w-36 flex-1 text-xs uppercase tracking-widest">
        {t("checkOut")}
        <input type="date" className={field} />
      </label>
      <label className="min-w-36 flex-1 text-xs uppercase tracking-widest">
        {t("guests")}
        <select className={field}>
          <option>{t("twoAdults")}</option>
          <option>{t("oneAdult")}</option>
        </select>
      </label>
      <ButtonLink href={BOOKING_HREF} variant="dark">{t("check")}</ButtonLink>
    </div>
  );
}