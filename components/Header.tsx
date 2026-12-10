"use client";

import { useTranslations } from "next-intl";
import Image from "next/image";
import { useState } from "react";
import { Link, usePathname } from "../i18n/navigation";
import { BOOKING_HREF, NAV_LINKS, isActive } from "../lib/navigation";
import ButtonLink from "./ButtonLink";
import LanguageSwitcher from "./LanguageSwitcher";

export default function Header() {
  const t = useTranslations("Nav");
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const close = () => setIsOpen(false);

  return (
    <header
      className="sticky top-0 z-40 border-b border-gold bg-heritage text-ivory"
      onKeyDown={(event) => event.key === "Escape" && close()}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-5 lg:px-10">
        <Link href="/" onClick={close}>
          <Image
            src="/images/logo.png"
            alt={t("logoAlt")}
            width={66}
            height={56}
            loading="eager"
          />
        </Link>

        <div className="flex items-center gap-4 lg:gap-8">
          <nav
            id="main-nav"
            aria-label={t("main")}
            className={`${isOpen ? "block" : "hidden"} absolute inset-x-0 top-full bg-heritage px-5 pb-6 lg:static lg:flex lg:items-center lg:gap-7 lg:p-0`}
          >
            <ul className="flex flex-col lg:flex-row lg:gap-7">
              {NAV_LINKS.map(({ key, href }) => (
                <li key={key}>
                  <Link
                    href={href}
                    onClick={close}
                    aria-current={isActive(pathname, href) ? "page" : undefined}
                    className="block border-b-2 border-transparent py-3 font-serif text-2xl hover:text-gold aria-[current=page]:border-gold aria-[current=page]:text-gold lg:py-1 lg:font-sans lg:text-sm"
                  >
                    {t(`links.${key}`)}
                  </Link>
                </li>
              ))}
            </ul>
            <LanguageSwitcher />
          </nav>

          <ButtonLink href={BOOKING_HREF} variant="gold">
            {t("bookNow")}
          </ButtonLink>

          <button
            type="button"
            className="min-h-11 px-2 text-sm lg:hidden"
            aria-expanded={isOpen}
            aria-controls="main-nav"
            onClick={() => setIsOpen((open) => !open)}
          >
            {isOpen ? t("close") : t("menu")}
          </button>
        </div>
      </div>
    </header>
  );
}