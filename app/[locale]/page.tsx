import BookingBar from "../../components/home/BookingBar";
import EventHalls from "../../components/home/EventHall";
import RoomSlider from "../../components/home/RoomSlider";
import { Dining, Discover, GuestVoice, Services, Story } from "../../components/home/Sections";
import Hero from "../../components/Hero";
import LocationMap from "../../components/LocationMap";
import StationScroll from "../../components/StationScroll";

export default function Home() {
  return (
    <>
      <StationScroll />
      <section>
        <Hero />
        <BookingBar />
      </section>
      <Story />
      <RoomSlider />
      <EventHalls />
      <Dining />
      <Services />
      <Discover />
      <GuestVoice />
      <LocationMap />
    </>
  );
}