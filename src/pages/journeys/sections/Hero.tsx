import heroImage from "../../../assets/private-room-evening.jpg";
import { ghostButton, primaryButton } from "../../../styles";
import { PARALLAX_IMAGE, useParallax } from "../../../hooks/useParallax";

export default function Hero() {
  const imageRef = useParallax<HTMLImageElement>(0.25);

  return (
    <section className="relative min-h-[85svh] flex items-end overflow-hidden">
      <img
        src={heroImage}
        alt="Noah's room in the evening, set up for a private journey, with a candle, a guitar, a frame drum and a mat on the rug"
        ref={imageRef}
        className={PARALLAX_IMAGE}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-bark/60 via-bark/50 to-bark" />

      <div className="relative w-full mx-auto max-w-5xl px-6 pb-20 sm:pb-28 pt-32 text-center">
        <p className="font-body text-[11px] sm:text-sm uppercase tracking-[0.2em] sm:tracking-[0.35em] text-bone/80">
          Safe and Sound Journeys
        </p>
        <h1 className="font-display italic text-bone mt-5 text-4xl sm:text-6xl lg:text-7xl leading-tight max-w-4xl mx-auto text-balance">
          Find clarity on <br className="sm:hidden" />
          your next steps
        </h1>
        <p className="font-body text-bone/85 text-base sm:text-xl leading-relaxed mt-8 max-w-2xl mx-auto text-balance">
          <span className="sm:block">
            From stuck to flow, with calm, clarity and confidence.
          </span>{" "}
          <span className="sm:block">
            Private <span className="whitespace-nowrap">one-on-one</span> sound
            journeys in Amsterdam Noord.
          </span>
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-10">
          <a href="/#contact" className={`${primaryButton} w-full sm:w-auto`}>
            Book a private journey
          </a>
          <a href="#expect" className={`${ghostButton} w-full sm:w-auto`}>
            What to expect
          </a>
        </div>
      </div>
    </section>
  );
}
