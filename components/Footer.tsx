import Image from "next/image";
import { useTranslations } from "next-intl";
import { CONTACT } from "../lib/contact";
import { Link } from "../i18n/navigation";

const explore = [["rooms", "/stay"], ["dining", "/dining"], ["events", "/events"], ["discover", "/discover"]] as const;
const hotel = [["story", "/our-story"], ["contact", "/contact"], ["enquiry", "/events/enquire"], ["reservations", "/book"]] as const;

function Column({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="mb-5 text-[10px] uppercase tracking-[0.2em] text-gold">{title}</p>
      <ul className="space-y-3 text-xs">{children}</ul>
    </div>
  );
}

export default function Footer() {
  const t = useTranslations("Footer");

  return (
    <footer className="bg-heritage text-ivory">
      <div className="mx-auto max-w-[1440px] px-5 pb-10 pt-16 lg:px-20">
        <div className="grid gap-12 border-t border-gold/40 pt-12 md:grid-cols-[1.2fr_1fr_1fr_1fr]">
          <div>
            <Image src="/images/logo.png" alt="Yellow Pagoda Hotel" width={80} height={68} />
            <p className="mt-6 text-xs">{t("address")}</p>
            <p className="mt-2 text-xs text-gold">{t("tagline")}</p>
          </div>
          <Column title={t("explore")}>
            {explore.map(([k, href]) => <li key={k}><Link href={href}>{t(`links.${k}`)}</Link></li>)}
          </Column>
          <Column title={t("hotel")}>
            {hotel.map(([k, href]) => <li key={k}><Link href={href}>{t(`links.${k}`)}</Link></li>)}
          </Column>
          <Column title={t("touch")}>
            <li>{CONTACT.phones[0]}<br />{CONTACT.phones[1]}</li>
            <li><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
            <li><a href={CONTACT.instagram} rel="noopener">{t("instagram")} ↗</a></li>
            <li><a href={CONTACT.facebook} rel="noopener">{t("facebook")} ↗</a></li>
          </Column>
        </div>
        <div className="mt-12 flex flex-wrap justify-between gap-4 border-t border-gold/40 pt-6 text-[11px]">
          <p>{t("rights")}</p>
          <Link href="/policies">{t("policies")} ↗</Link>
        </div>
      </div>
    </footer>
  );
}
