import image from "../../../assets/noah-staff-field.jpg";
import Section from "../../../components/layout/Section";
import SectionTitle from "../../../components/layout/SectionTitle";
import { linkClass } from "../../../styles";

export default function AboutNoah() {
  return (
    <Section
      className="border-t border-bone/10"
      glow="radial-gradient(ellipse 60% 55% at 20% 50%, rgba(201,150,44,0.2), transparent 70%)"
    >
      <div className="grid gap-12 md:grid-cols-[5fr_6fr] md:gap-16 items-center">
        <img
          src={image}
          alt="Noah holding a wooden staff in an open field, looking out over the land"
          loading="lazy"
          className="-mx-6 w-[calc(100%+3rem)] max-w-none md:mx-0 md:w-full aspect-[4/5] object-cover object-[50%_45%]"
        />
        <div className="font-body text-bone/75 text-base sm:text-lg leading-relaxed space-y-5">
          <SectionTitle align="left" spacing="mb-6">
            About Noah
          </SectionTitle>
          <p>
            Noah is a musician from Goa, based in Amsterdam since 2015. He
            played in rock bands for years before his music became softer, and
            today he uses both sides in his work.
          </p>
          <p>
            He knows ceremonies and retreats from his own healing journey too.
            Together with his training in parts-work (Internal Family Systems),
            this helps him sense what people need when something comes up.
          </p>
          <p>
            Noah is part of the Alegria Retreats team, and plays sound journeys
            at Rumah Yoga in Amsterdam.
          </p>
          <a href="/#about" className={`${linkClass} inline-block`}>
            More about Noah
          </a>
        </div>
      </div>
    </Section>
  );
}
