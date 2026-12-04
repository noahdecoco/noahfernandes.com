import Section from "../../../components/layout/Section";
import { HIPSY_URL } from "../../../config";
import { ghostButton } from "../../../styles";

// group journeys are booked on Hipsy, so this only points there
export default function GroupJourneys() {
  return (
    <Section
      id="group"
      padding="py-16 sm:py-20"
      className="border-t border-bone/10"
      glow="radial-gradient(ellipse 50% 60% at 15% 40%, rgba(201,150,44,0.14), transparent 70%)"
    >
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
        <div className="max-w-xl">
          <h2 className="font-display italic text-bone text-3xl sm:text-4xl leading-tight">
            Group journeys
          </h2>
          <p className="font-body text-bone/70 text-base sm:text-lg leading-relaxed mt-4">
            Group sound journeys, breathwork concerts and movement sessions
            are listed on Hipsy, where you can book a place.
          </p>
        </div>
        <a
          href={HIPSY_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={`${ghostButton} self-start md:self-auto shrink-0`}
        >
          Upcoming group journeys on Hipsy
        </a>
      </div>
    </Section>
  );
}
