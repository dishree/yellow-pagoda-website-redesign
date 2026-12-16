import { useTranslations } from "next-intl";

const PLACE = "Yellow+Pagoda+Hotel,+Kantipath,+Kathmandu";

export default function LocationMap() {
  const t = useTranslations("Location");
  return (
    <section className="grid content-center gap-10 px-5 py-14 lg:min-h-[calc(100svh-5rem)] lg:grid-cols-2 lg:px-16">
      <div>
        <h2 className="font-serif text-5xl lg:text-6xl">{t("title")}</h2>
        <p className="my-6">{t("address")}</p>
        <a href={`https://www.google.com/maps/dir/?api=1&destination=${PLACE}`}
          className="inline-block bg-heritage px-5 py-3 text-sm text-ivory">
          {t("directions")}
        </a>
      </div>
      <iframe title={t("title")} loading="lazy"
        src={`https://www.google.com/maps?q=${PLACE}&output=embed`}
        className="min-h-96 w-full border-0" />
    </section>
  );
}