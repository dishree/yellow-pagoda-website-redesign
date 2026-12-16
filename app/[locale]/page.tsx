import BookingBar from "../../components/home/BookingBar";
import Dining from "../../components/home/Dining";
import Discover from "../../components/home/Discover";
import Events from "../../components/home/Events";
import FinalCta from "../../components/home/FinalCta";
import Guests from "../../components/home/Guests";
import Hero from "../../components/home/Hero";
import Rooms from "../../components/home/Rooms";
import Services from "../../components/home/Services";
import Story from "../../components/home/Story";

export default function Home() {
  return (
    <>
      <Hero />
      <BookingBar />
      <Story />
      <Rooms />
      <Events />
      <Dining />
      <Services />
      <Discover />
      <Guests />
      <FinalCta />
    </>
  );
}
