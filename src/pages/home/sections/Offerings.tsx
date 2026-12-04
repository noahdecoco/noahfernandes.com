import offeringsImage from "../../../assets/journey-room-mats.jpg";
import Section from "../../../components/layout/Section";
import SectionTitle from "../../../components/layout/SectionTitle";
import JourneyShift from "../../../components/JourneyShift";
import { external } from "../../../lib/links";
import { JOURNEYS_PATH } from "../../../config";
import { primaryButton } from "../../../styles";
import { OFFERINGS, PRIVATE_JOURNEY } from "../content";

// the other offerings step down a little, like notes on a stave
const STAGGER = ["md:mt-0", "md:mt-10", "md:mt-20"];

export default function Offerings() {
  const p = PRIVATE_JOURNEY;

  return (
    <Section id="offerings" image={offeringsImage} overlay="bg-bark/85">
      <SectionTitle kicker="Where the music lives" align="left">
        Offerings
      </SectionTitle>

      {/* the main offer: private journeys, with the shift they make */}
      <div className="grid gap-10 md:grid-cols-2 md:gap-16 items-center">
        <div>
          <h3 className="font-display italic text-bone text-3xl sm:text-5xl leading-tight">
            {p.title}
          </h3>
          <p className="font-body text-bone/75 text-base sm:text-lg leading-relaxed mt-5">
            {p.body}
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-4 mt-8">
            <a href="/#contact" className={primaryButton}>
              Book a private journey
            </a>
            <a
              href={JOURNEYS_PATH}
              className="font-body text-ochre text-sm hover:text-bone transition-colors"
            >
              More about private journeys →
            </a>
          </div>
        </div>
        <JourneyShift />
      </div>

      {/* the other offerings */}
      <div className="grid gap-12 md:grid-cols-3 md:gap-10 mt-20 sm:mt-28">
        {OFFERINGS.map((o, i) => (
          <div
            key={o.title}
            className={`border-l border-ochre/30 pl-6 ${STAGGER[i] ?? ""}`}
          >
            <h3 className="font-display italic text-bone text-2xl leading-tight">
              {o.title}
            </h3>
            <p className="font-body text-bone/70 text-base leading-relaxed mt-3">
              {o.body}
            </p>
            {o.link && (
              <a
                href={o.link.href}
                {...external(o.link.href)}
                className="inline-block mt-4 font-body text-ochre text-sm hover:text-bone transition-colors"
              >
                {o.link.label} →
              </a>
            )}
          </div>
        ))}
      </div>
    </Section>
  );
}
