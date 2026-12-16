import { useTranslations } from "next-intl";
import Image from "next/image";
import { Link } from "../i18n/navigation";
import { BOOKING_HREF, EVENT_ENQUIRY_HREF } from "../lib/navigation";
import ButtonLink from "./ButtonLink";

const COLUMNS = {
  explore: [
    ["rooms", "/stay"],
    ["dining", "/dining"],
    ["events", "/events"],
    ["discover", "/discover"],
  ],
  hotel: [
    ["story", "/our-story"],
    ["contact", "/contact"],
    ["enquiry", EVENT_ENQUIRY_HREF],
    ["reservations", BOOKING_HREF],
  ],
} as const;

export default function Footer() {
  const t = useTranslations("Footer");
  const heading = "mb-3 text-xs uppercase tracking-[0.2em] text-gold";
  const link = "block py-1 hover:text-gold";

  return (
    <>
      <div className="bg-gold px-5 py-20 text-heritage lg:px-16">
        <p className="mb-6 font-serif text-5xl lg:text-7xl">{t("banner")}</p>
        <div className="flex flex-wrap gap-3">
          <ButtonLink href={BOOKING_HREF} variant="dark">{t("book")}</ButtonLink>
          <ButtonLink href={EVENT_ENQUIRY_HREF} variant="dark">{t("enquire")}</ButtonLink>
        </div>
      </div>
      <footer className="bg-heritage px-5 py-12 text-sm text-ivory lg:px-16">
        <div className="grid gap-10 border-t border-gold/40 pt-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Image src="/images/logo.png" alt="Yellow Pagoda Hotel" width={76} height={65} />
            <p className="mt-4">{t("address")}</p>
            <p className="mt-2 text-gold">{t("since")}</p>
          </div>
          {(["explore", "hotel"] as const).map((column) => (
            <div key={column}>
              <h2 className={heading}>{t(`${column}.title`)}</h2>
              {COLUMNS[column].map(([key, href]) => (
                <Link key={key} href={href} className={link}>{t(`${column}.${key}`)}</Link>
              ))}
            </div>
          ))}
          <div>
            <h2 className={heading}>{t("touch")}</h2>
            <a className={link} href="tel:+977015327345">+977 01-5327345</a>
            <a className={link} href="tel:+9779851025305">+977 9851025305</a>
            <a className={link} href="mailto:info@yellowpagoda.com">info@yellowpagoda.com</a>
            <a className={link} href="https://www.instagram.com/yellowpagodahotel/">Instagram ↗</a>
            <a className={link} href="https://www.facebook.com/yellowpagodahotel">Facebook ↗</a>
          </div>
        </div>
        <div className="mt-10 flex flex-wrap justify-between gap-4 border-t border-gold/40 pt-6 text-xs">
          <p>© 2026 Yellow Pagoda Hotel</p>
          <a href="https://www.yellowpagoda.com/cancellation-policy">{t("policies")} ↗</a>
        </div>
      </footer>
    </>
  );
}