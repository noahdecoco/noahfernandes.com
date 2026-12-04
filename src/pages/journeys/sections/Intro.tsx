import roomImage from "../../../assets/private-room-day.jpg";
import JourneyShift from "../../../components/JourneyShift";
import Section from "../../../components/layout/Section";

export default function Intro() {
  return (
    <Section
      padding="py-20 sm:py-24"
      glow="radial-gradient(ellipse 55% 60% at 20% 40%, rgba(74,93,58,0.28), transparent 70%), radial-gradient(ellipse 45% 50% at 85% 70%, rgba(62,58,94,0.30), transparent 70%)"
    >
      <div className="max-w-3xl mx-auto text-center font-display italic text-bone/90 text-xl sm:text-3xl leading-snug text-balance">
        <p>
          A private journey is shaped around where you are right now. Noah
          combines live sound and music with parts-work (Internal Family
          Systems), guiding you from where you are, to where you want to be.
        </p>
      </div>
      <div className="grid gap-10 md:grid-cols-2 md:gap-12 items-center mt-14 sm:mt-20">
        <img
          src={roomImage}
          alt="Noah's room in daylight, with a mat on the rug, singing bowls around it and a guitar by the window"
          loading="lazy"
          className="-mx-6 w-[calc(100%+3rem)] max-w-none md:mx-0 md:w-full aspect-[4/5] object-cover"
        />
        <JourneyShift />
      </div>
    </Section>
  );
}
