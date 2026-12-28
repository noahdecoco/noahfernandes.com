import roomImage from "../../../assets/private-room-day.jpg";
import JourneyShift from "../../../components/JourneyShift";
import Section from "../../../components/layout/Section";
import SectionTitle from "../../../components/layout/SectionTitle";

// who it's for: people at a crossroads, told through where they're going
export default function ForYou() {
  return (
    <Section
      className="border-t border-bone/10"
      glow="radial-gradient(ellipse 50% 60% at 85% 30%, rgba(201,150,44,0.14), transparent 70%)"
    >
      <div className="grid gap-12 md:grid-cols-[5fr_6fr] md:gap-16 items-center">
        <img
          src={roomImage}
          alt="Noah's room in daylight, with a mat on the rug, singing bowls around it and a guitar by the window"
          loading="lazy"
          className="-mx-6 w-[calc(100%+3rem)] max-w-none md:mx-0 md:w-full aspect-[4/5] object-cover"
        />
        <div>
          <SectionTitle kicker="Is this for you?" align="left" spacing="mb-6">
            When you're at a crossroads
          </SectionTitle>
          <p className="font-body text-bone/75 text-base sm:text-lg leading-relaxed mb-10">
            Maybe one part of you pulls one way while another part pulls the
            other. The answer is often already inside you, but it's buried
            under the noise of the mind. A journey gives you a moment to pause
            and listen to it.
          </p>
          <JourneyShift />
        </div>
      </div>
    </Section>
  );
}
