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
        <p>A moment to slow down and find what's true for you.</p>
        <p className="font-body not-italic text-bone/70 text-base sm:text-lg leading-relaxed mt-6">
          The answer is often already inside you, but it's buried under the
          noise of the mind. With live sound and music, combined with
          parts-work (Internal Family Systems), Noah helps you quiet that noise
          and listen to what's true for you, so you can see your next steps.
        </p>
      </div>

      {/* who it's for: people at a crossroads, told through where they're going */}
      <div className="max-w-2xl mx-auto text-center mt-14 sm:mt-20 border-t border-bone/10 pt-14 sm:pt-16">
        <p className="font-body text-ochre/80 text-xs uppercase tracking-[0.3em]">
          Is this for you?
        </p>
        <p className="font-display italic text-bone text-2xl sm:text-4xl leading-tight mt-4 text-balance">
          For when you're at a crossroads, and one part of you pulls one way
          while another part pulls the other
        </p>
        <p className="font-body text-bone/75 text-base sm:text-lg leading-relaxed mt-6 text-balance">
          A journey gives you a moment to really pause and listen within, so
          you can move from feeling stuck to flow, with calm, clarity and
          confidence about your next steps.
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
