type Props = {
  eyebrow: string;
  title: string;
  emphasis?: string;
  intro?: string;
};

export default function PageHero({ eyebrow, title, emphasis, intro }: Props) {
  return (
    <section className="bg-sand">
      <div className="mx-auto max-w-7xl px-5 py-16 lg:px-10 lg:py-24">
        <p className="text-xs uppercase tracking-[0.2em] text-oxblood">{eyebrow}</p>
        <h1 className="mt-4 font-serif text-5xl leading-tight lg:text-8xl">
          {title}
          {emphasis && <> <em>{emphasis}</em></>}
        </h1>
        {intro && <p className="mt-6 max-w-xl">{intro}</p>}
      </div>
    </section>
  );
}