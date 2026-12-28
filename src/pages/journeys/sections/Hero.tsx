import heroImage from "../../../assets/journey-guitar-wide.jpg";
import { ghostButton, primaryButton } from "../../../styles";
import { useParallax } from "../../../hooks/useParallax";

export default function Hero() {
  const imageRef = useParallax<HTMLImageElement>(0.25);

  return (
    <section className="relative min-h-svh flex items-end overflow-hidden">
      <img
        src={heroImage}
        alt="Noah playing guitar and smiling beside someone lying down under a blanket with an eye mask"
        ref={imageRef}
        // starts right below the menu bar, so Noah's face stays visible
        className="absolute inset-x-0 top-16 w-full h-[70%] sm:h-[90%] object-cover object-[52%_0%] will-change-transform"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-bark/20 via-bark/45 to-bark to-75% sm:to-95%" />

      <div className="relative w-full mx-auto max-w-5xl px-6 pb-16 sm:pb-20 pt-32 text-center">
        <p className="font-body text-[11px] sm:text-sm uppercase tracking-[0.2em] sm:tracking-[0.35em] text-bone/80">
          One-on-one in Amsterdam Noord
        </p>
        <h1 className="font-display italic text-bone mt-5 text-4xl sm:text-6xl lg:text-7xl leading-tight text-balance">
          Private Sound Journeys
        </h1>
        <p className="font-body text-bone/90 text-base sm:text-xl leading-relaxed mt-6 max-w-2xl mx-auto text-balance">
          I play live music just for you, so you can slow down, go inwards and
          find clarity on your next steps.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-8">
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
