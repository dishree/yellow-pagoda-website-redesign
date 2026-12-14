import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Suspense } from "react";
import RoomPageContent from "../../../../components/RoomPageContent";
import { getRoom, localize, ROOMS } from "../../../../lib/rooms";

export function generateStaticParams() {
  return ROOMS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/stay/[slug]">): Promise<Metadata> {
  const { locale, slug } = await params;
  const room = getRoom(slug);
  if (!room) return {};
  const t = await getTranslations({ locale, namespace: "Stay" });
  return {
    title: t("roomMetaTitle", { name: localize(room.name, locale) }),
    description: localize(room.summary, locale),
  };
}

export default function RoomPage({ params }: PageProps<"/[locale]/stay/[slug]">) {
  return (
    <Suspense fallback={<div className="min-h-[60svh]" aria-hidden />}>
      <RoomPageContent params={params} />
    </Suspense>
  );
}