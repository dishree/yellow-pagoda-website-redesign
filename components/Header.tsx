"use client";

import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";
import { useState } from "react";
import { Link, usePathname } from "../i18n/navigation";
import { BOOKING_HREF, NAV_LINKS, isActive } from "../lib/navigation";
import { localize } from "../lib/rooms";
import ButtonLink from "./ButtonLink";
import LanguageSwitcher from "./LanguageSwitcher";

export default function Header() {
  const t = useTranslations("Nav");
  const locale = useLocale();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  const closeAll = () => {
    setIsOpen(false);
    setOpenMenu(null);
  };

  return (
    <header
      className="sticky top-0 z-40 border-b border-gold bg-heritage text-ivory"
      onMouseLeave={() => setOpenMenu(null)}
      onKeyDown={(event) => event.key === "Escape" && closeAll()}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-5 lg:px-10">
        <Link href="/" onClick={closeAll} className="flex items-center gap-3">
          <Image src="/images/logo.png" alt={t("logoAlt")} width={66} height={56} loading="eager" />
          <span className="hidden text-xs xl:block">
            <b className="block uppercase tracking-widest">{t("place")}</b>
            <span className="text-gold">{t("welcoming")}</span>
          </span>
        </Link>
        <div className="flex items-center gap-4 lg:gap-8">
          <nav
            id="main-nav"
            aria-label={t("main")}
            className={`${isOpen ? "block" : "hidden"} absolute inset-x-0 top-full max-h-[calc(100svh-5rem)] overflow-y-auto bg-heritage px-5 pb-6 lg:static lg:flex lg:max-h-none lg:items-center lg:gap-7 lg:overflow-visible lg:p-0`}
          >
            <ul className="flex flex-col lg:flex-row lg:gap-7">
              {NAV_LINKS.map((item) => {
                const menuOpen = openMenu === item.key;
                // Hovering or tabbing onto an item opens its menu, or closes the open one
                const show = () => setOpenMenu(item.menu ? item.key : null);

                return (
                  <li
                    key={item.key}
                    onMouseEnter={show}
                    onFocus={show}
                    onBlur={(event) => {
                      if (!event.currentTarget.contains(event.relatedTarget)) {
                        setOpenMenu((current) => (current === item.key ? null : current));
                      }
                    }}
                  >
                    <Link
                      href={item.href}
                      onClick={closeAll}
                      aria-current={isActive(pathname, item.href) ? "page" : undefined}
                      className="block border-b-2 border-transparent py-3 font-serif text-2xl hover:text-gold aria-[current=page]:border-gold aria-[current=page]:text-gold lg:py-1 lg:font-sans lg:text-sm"
                    >
                      {t(`links.${item.key}`)}
                    </Link>

                    {item.menu && menuOpen && (
                      <div className="hidden lg:absolute lg:inset-x-0 lg:top-full lg:block lg:border-b lg:border-gold lg:bg-heritage">
                        <div className="mx-auto grid max-w-7xl grid-cols-[2fr_1fr] gap-8 px-10 py-12">
                          <div>
                            <p className="text-xs uppercase tracking-[0.2em] text-gold">
                              {t(`groups.${item.key}`)}
                            </p>
                            <ul className="mt-4 grid grid-cols-2 gap-x-12 gap-y-1">
                              {item.menu.map((entry) => (
                                <li key={entry.href}>
                                  <Link
                                    href={entry.href}
                                    onClick={closeAll}
                                    className="block py-1.5 font-serif text-3xl hover:text-gold"
                                  >
                                    {localize(entry.label, locale)}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <p className="text-xs uppercase tracking-[0.2em] text-gold">
                              {t("quickLinks")}
                            </p>
                            <ul className="mt-4 space-y-3 text-sm">
                              <li>
                                <Link href={item.href} onClick={closeAll} className="hover:text-gold">
                                  {t(`viewAll.${item.key}`)}
                                </Link>
                              </li>
                              <li>
                                <Link href={BOOKING_HREF} onClick={closeAll} className="hover:text-gold">
                                  {t("checkAvailability")}
                                </Link>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    )}
                  </li>
                );
              })}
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