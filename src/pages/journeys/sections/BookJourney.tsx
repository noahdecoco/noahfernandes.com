import roomImage from "../../../assets/private-room-evening.jpg";
import Section from "../../../components/layout/Section";
import SectionTitle from "../../../components/layout/SectionTitle";
import { primaryButton } from "../../../styles";

// the last thing on the page: how to book
export default function BookJourney() {
  return (
    <Section id="book" image={roomImage} overlay="bg-bark/80">
      <div className="max-w-xl mx-auto text-center">
        <SectionTitle spacing="mb-6">Book a private journey</SectionTitle>
        <p className="font-body text-bone/80 text-base sm:text-lg leading-relaxed">
          Tell Noah a little about where you are right now, and he'll get back
          to you to find a time that works.
        </p>
        <a href="/#contact" className={`${primaryButton} mt-8`}>
          Get in touch
        </a>
        <p className="font-body text-bone/60 text-sm mt-10">
          Private journeys are part of Safe and Sound Journeys, which Noah
          founded in 2024.
        </p>
      </div>
    </Section>
  );
}
