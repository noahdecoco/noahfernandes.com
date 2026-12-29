import heroImage from "../../../assets/noah-flute-sunrise.jpg";
import { ghostButton, primaryButton } from "../../../styles";

export default function Hero() {
  return (
    <section className="relative md:min-h-svh pt-16 overflow-hidden flex items-center">
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 60% at 15% 40%, rgba(201,150,44,0.18), transparent 70%)",
        }}
      />
      <div className="relative mx-auto w-full max-w-5xl px-6 pb-16 md:py-16 grid gap-10 md:grid-cols-[6fr_5fr] md:gap-14 items-center">
        <div className="order-2 md:order-1">
          <p className="font-body text-xs sm:text-sm uppercase tracking-[0.25em] text-ochre">
            Noah Fernandes
          </p>
          <h1 className="font-display italic text-bone mt-4 text-4xl sm:text-5xl lg:text-6xl leading-tight">
            Live music for retreats and ceremonies
          </h1>
          <p className="font-body text-bone/85 text-base sm:text-xl leading-relaxed mt-6">
            I play live and in the moment, to support the people in the room
            and the facilitators who guide them.
          </p>
          <div className="flex flex-col sm:flex-row flex-wrap gap-3 mt-8">
            <a href="/#contact" className={`${primaryButton} text-center`}>
              Ask if I'm available
            </a>
            <a href="#hear" className={`${ghostButton} text-center`}>
              Listen to my music
            </a>
          </div>
        </div>
        <img
          src={heroImage}
          alt="Noah playing a wooden flute on a misty bridge at sunrise"
          className="order-1 md:order-2 -mx-6 w-[calc(100%+3rem)] max-w-none md:mx-0 md:w-full aspect-square md:aspect-[4/5] object-cover object-[50%_60%]"
        />
      </div>
    </section>
  );
}
