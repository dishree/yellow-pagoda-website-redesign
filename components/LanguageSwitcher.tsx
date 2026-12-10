"use client";

import { useLocale, useTranslations } from "next-intl";
import { useId } from "react";
import { usePathname, useRouter } from "../i18n/navigation";

const LANGUAGES = [
  { code: "en", name: "English" },
  { code: "ne", name: "नेपाली" },
] as const;

export default function LanguageSwitcher() {
  const t = useTranslations("Nav");
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const id = useId();

  return (
    <div className="py-3 lg:py-0">
      <label htmlFor={id} className="sr-only">
        {t("language")}
      </label>
            <select
        id={id}
        value={locale}
        onChange={(event) => router.replace(pathname, { locale: event.target.value })}
        className="min-h-11 w-24 cursor-pointer bg-transparent text-sm text-ivory hover:text-gold lg:min-h-0"
      >
        {LANGUAGES.map(({ code, name }) => (
          <option key={code} value={code} lang={code} className="bg-heritage text-ivory">
            {name}
          </option>
        ))}
      </select>
    </div>
  );
}