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
  id, title, text, tone, image, actions, reverse = false,
}: Props) {
  const { section, button } = TONES[tone];

  return (
    <section aria-labelledby={`${id}-heading`} className={section}>
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 lg:grid-cols-2 lg:px-10 lg:py-24">
        <div className={reverse ? "lg:order-last" : undefined}>
          <h2 id={`${id}-heading`} className="font-serif text-4xl lg:text-6xl">
            {title}
          </h2>
          <p className="my-6 max-w-md leading-relaxed">{text}</p>
          <div className="flex flex-wrap gap-3">
            {actions.map((action) => (
              <ButtonLink key={action.href} href={action.href} variant={button}>
                {action.label}
              </ButtonLink>
            ))}
          </div>
        </div>
        {image && (
          <div className="pagoda-top relative aspect-4/3">
            <Image
              src={image.src}
              alt={image.alt}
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