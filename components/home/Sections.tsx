import { useTranslations } from "next-intl";
import Image from "next/image";
import ButtonLink from "../ButtonLink";

const station = "flex flex-col justify-center px-5 py-14 lg:min-h-[calc(100svh-5rem)] lg:px-16";
const heading = "font-serif text-5xl lg:text-6xl";
const eyebrow = "mb-3 text-xs uppercase tracking-[0.2em]";

export function Story() {
  const t = useTranslations("HomePage.story");
  return (
    <section className={station}>
      <p className={`${eyebrow} text-oxblood`}>{t("eyebrow")}</p>
      <h2 className={heading}>{t("title")}</h2>
      <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_2fr]">
        <div>
          <p className="font-serif text-8xl leading-none text-oxblood lg:text-9xl">1971</p>
          <p className="my-4">{t("text")}</p>
          <p className="mb-6 text-sm">{t("renewed")}</p>
          <ButtonLink href="/our-story" variant="dark">{t("cta")}</ButtonLink>
        </div>
        <div className="relative min-h-80">
          <Image src="/images/hotel-exterior.jpg" alt={t("imageAlt")} fill
            sizes="(min-width: 1024px) 66vw, 100vw" className="object-cover" />
        </div>
      </div>
    </section>
  );
}

export function Dining() {
  const t = useTranslations("HomePage.dining");
  return (
    <section className={station}>
      <h2 className={heading}>{t("title")}</h2>
      <div className="mt-8 grid grid-cols-4 items-start gap-4">
        <div className="relative col-span-3 mt-8 h-[40svh] min-h-52">
          <Image src="/images/kailash-restaurant.jpg" alt={t("imageAlt")} fill
            sizes="75vw" className="object-cover" />
        </div>
        <div className="relative h-[28svh] min-h-40">
          <Image src="/images/kailash-bar.jpg" alt={t("barAlt")} fill
            sizes="25vw" className="object-cover" />
        </div>
      </div>
      <div className="mt-8 flex flex-wrap items-center gap-6">
        <p className="max-w-md">{t("text")}</p>
        <ButtonLink href="/dining" variant="dark">{t("cta")}</ButtonLink>
      </div>
    </section>
  );
}

export function Services() {
  const t = useTranslations("HomePage.services");
  return (
    <section className={`${station} bg-sand`}>
      <h2 className={heading}>{t("title")}</h2>
      <ol className="mt-10 grid gap-8 lg:grid-cols-3">
        {(["arrive", "connected", "explore"] as const).map((key, i) => (
          <li key={key} className="border-t border-gold pt-4">
            <p className="text-sm text-oxblood">0{i + 1}</p>
            <h3 className="my-2 font-serif text-3xl">{t(`${key}.title`)}</h3>
            <p>{t(`${key}.text`)}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Discover() {
  const t = useTranslations("HomePage.discover");
  return (
    <section className={station}>
      <div className="grid gap-10 lg:grid-cols-2">
        <div>
          <h2 className={heading}>{t("title")}</h2>
          <p className="my-6 max-w-md">{t("text")}</p>
          <ButtonLink href="/discover" variant="dark">{t("cta")}</ButtonLink>
        </div>
        <ol>
          {(["thamel", "durbar", "swayambhu"] as const).map((key, i) => (
            <li key={key} className="flex gap-6 border-t border-gold py-5">
              <span className="text-sm text-oxblood">0{i + 1}</span>
              <div>
                <h3 className="font-serif text-3xl">{t(`${key}.title`)}</h3>
                <p className="text-sm">{t(`${key}.text`)}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function GuestVoice() {
  const t = useTranslations("HomePage.guest");
  return (
    <section className={`${station} bg-sand`}>
      <h2 className={`${eyebrow} text-oxblood`}>{t("eyebrow")}</h2>
      {/* The guest's words stay in English, exactly as published */}
      <blockquote lang="en" className="max-w-4xl font-serif text-4xl lg:text-6xl">
        “Nice hotel with spacious rooms and clean bathroom facilities.”
      </blockquote>
      <p className="mt-6">Padmanabhan C · India</p>
      <p className="mt-2 text-sm">{t("source")}</p>
    </section>
  );
}