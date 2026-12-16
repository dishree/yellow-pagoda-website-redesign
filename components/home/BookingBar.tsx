import { useTranslations } from "next-intl";

const field = "mt-2 w-full border-b border-heritage/25 bg-transparent pb-2 text-sm outline-none focus:border-heritage";
const label = "text-[10px] uppercase tracking-[0.18em] text-heritage/60";

export default function BookingBar() {
  const t = useTranslations("Home.bookingBar");

  return (
    <section aria-label={t("label")} className="station border-y border-heritage/15 bg-sand">
      <form
        action="/book"
        method="get"
        className="mx-auto grid max-w-[1440px] items-end gap-6 px-5 py-8 md:grid-cols-2 lg:grid-cols-[1.1fr_1fr_1fr_1fr_auto] lg:px-20"
      >
        <div>
          <p className="text-[10px] uppercase tracking-[0.18em] text-oxblood">{t("label")}</p>
          <p className="mt-2 font-serif text-2xl">{t("title")}</p>
        </div>
        <label>
          <span className={label}>{t("checkIn")}</span>
          <input type="date" name="checkin" required defaultValue="2026-12-10" className={field} />
        </label>
        <label>
          <span className={label}>{t("checkOut")}</span>
          <input type="date" name="checkout" required defaultValue="2026-12-12" className={field} />
        </label>
        <label>
          <span className={label}>{t("guests")}</span>
          <select name="guests" defaultValue="2-1" className={field}>
            <option value="1-1">1 · 1</option>
            <option value="2-1">{t("guestsValue")}</option>
            <option value="3-2">3 · 2</option>
            <option value="4-2">4 · 2</option>
          </select>
        </label>
        <button type="submit" className="h-11 bg-heritage px-6 text-xs text-ivory transition-colors hover:bg-[#24403a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold">
          {t("submit")}
        </button>
      </form>
    </section>
  );
}
