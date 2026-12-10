import FeatureSection from "../../components/FeatureSection";
import Hero from "../../components/Hero";
import { HOME_SECTIONS } from "../../lib/home-content";

export default function Home() {
  return (
    <>
      <Hero />
      {HOME_SECTIONS.map((section, index) => (
        <FeatureSection key={section.id} {...section} reverse={index % 2 === 0} />
      ))}
    </>
  );
}