"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "../i18n/navigation";

const LANGUAGES = [
  { code: "en", label: "EN", name: "English" },
  { code: "ne", label: "नेपाली", name: "नेपाली" },
] as const;

export default function LanguageSwitcher() {
  const t = useTranslations("Nav");
  const current = useLocale();
  const pathname = usePathname();

  return (
    <ul aria-label={t("language")} className="flex gap-4 py-3 text-sm lg:py-0">
      {LANGUAGES.map(({ code, label, name }) => (
        <li key={code}>
          <Link
            href={pathname}
            locale={code}
            lang={code}
            hrefLang={code}
            aria-label={name}
            aria-current={code === current ? "true" : undefined}
            className="border-b-2 border-transparent py-1 hover:text-gold aria-[current=true]:border-gold aria-[current=true]:text-gold"
          >
            {label}
          </Link>
        </li>
      ))}
    </ul>
  );
}