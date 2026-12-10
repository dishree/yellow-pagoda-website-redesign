import Image from "next/image";
import { BOOKING_HREF } from "../lib/navigation";
import ButtonLink from "./ButtonLink";

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative flex min-h-[80svh] items-end text-ivory"
    >
      <Image
        src="/images/hotel-exterior.jpg"
        alt="Front entrance of Yellow Pagoda Hotel"
        fill
        preload
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-linear-to-t from-heritage via-heritage/50 to-transparent" />
      <div className="relative mx-auto w-full max-w-7xl px-5 pb-16 lg:px-10">
        <p className="text-xs uppercase tracking-[0.2em]">
          Yellow Pagoda Hotel · Est. 1971
        </p>
        <h1 id="hero-heading" className="mt-4 font-serif text-6xl leading-none lg:text-8xl">
          A Legacy of <em className="block">Hospitality</em>
        </h1>
        <p className="my-6 max-w-sm">
          In the heart of Kathmandu. At the heart of your journey.
        </p>
        <ButtonLink href={BOOKING_HREF} variant="gold">
          Reserve your stay
        </ButtonLink>
      </div>
    </section>
  );
}