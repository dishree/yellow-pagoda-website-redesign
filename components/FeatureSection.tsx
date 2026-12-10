import { useTranslations } from "next-intl";
import Image from "next/image";
import type { HomeSection } from "../lib/home-content";
import ButtonLink from "./ButtonLink";

const TONES = {
  ivory: { section: "bg-ivory text-heritage", button: "dark" },
  heritage: { section: "bg-heritage text-ivory", button: "gold" },
  oxblood: { section: "bg-oxblood text-ivory", button: "gold" },
  sand: { section: "bg-sand text-heritage", button: "dark" },
} as const;

type Props = HomeSection & { reverse?: boolean };

export default function FeatureSection({
  id, tone, imageSrc, actions, reverse = false,
}: Props) {
  const t = useTranslations(`Home.sections.${id}`);
  const { section, button } = TONES[tone];

  return (
    <section aria-labelledby={`${id}-heading`} className={section}>
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 lg:grid-cols-2 lg:px-10 lg:py-24">
        <div className={reverse ? "lg:order-last" : undefined}>
          <h2 id={`${id}-heading`} className="font-serif text-4xl lg:text-6xl">
            {t("title")}
          </h2>
          <p className="my-6 max-w-md leading-relaxed">{t("text")}</p>
          <div className="flex flex-wrap gap-3">
            {actions.map((action) => (
              <ButtonLink key={action.id} href={action.href} variant={button}>
                {t(`actions.${action.id}`)}
              </ButtonLink>
            ))}
          </div>
        </div>
        {imageSrc && (
          <div className="pagoda-top relative aspect-4/3">
            <Image
              src={imageSrc}
              alt={t("imageAlt")}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        )}
      </div>
    </section>
  );
}