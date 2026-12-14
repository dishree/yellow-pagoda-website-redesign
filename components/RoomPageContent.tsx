import { notFound } from "next/navigation";
import { getRoom } from "../lib/rooms";
import RoomDetail from "./RoomDetail";

type Props = { params: Promise<{ slug: string }> };

// Reads the URL inside <Suspense> (see the page), so the rest can be prerendered
export default async function RoomPageContent({ params }: Props) {
  const { slug } = await params;
  const room = getRoom(slug);
  if (!room) notFound();
  return <RoomDetail room={room} />;
}