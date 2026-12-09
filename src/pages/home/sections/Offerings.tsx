import offeringsImage from "../../../assets/journey-room-mats.jpg";
import Section from "../../../components/layout/Section";
import SectionTitle from "../../../components/layout/SectionTitle";
import JourneyShift from "../../../components/JourneyShift";
import { external } from "../../../lib/links";
import { JOURNEYS_PATH } from "../../../config";
import { primaryButton } from "../../../styles";
import { OFFERINGS, PRIVATE_JOURNEY } from "../content";

export default function Offerings() {
  const p = PRIVATE_JOURNEY;

  return (
    <Section id="offerings" image={offeringsImage} overlay="bg-bark/85">
      <SectionTitle kicker="From one person to a festival crowd" align="left">
        Sound Journeys
      </SectionTitle>

      {/* the main offer: private journeys, with the shift they make */}
      <div className="grid gap-10 md:grid-cols-2 md:gap-16 items-center">
        <div>
          <p className="font-body text-ochre/80 text-xs uppercase tracking-[0.3em] mb-3">
            Just you
          </p>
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

      {/* the same journeys, for groups and crowds */}
      <div className="grid gap-12 md:grid-cols-2 md:gap-16 mt-20 sm:mt-28">
        {OFFERINGS.map((o) => (
          <div key={o.title} className="border-l border-ochre/30 pl-6">
            <p className="font-body text-ochre/80 text-xs uppercase tracking-[0.3em] mb-3">
              {o.size}
            </p>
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

      {/* one way to hear about all the group events */}
      <p className="font-body text-bone/70 text-base leading-relaxed mt-16 sm:mt-24 max-w-2xl">
        Hear about upcoming group journeys and events first.{" "}
        <a
          href="/#newsletter"
          className="text-ochre hover:text-bone transition-colors whitespace-nowrap"
        >
          Sign up for the newsletter →
        </a>
      </p>
    </Section>
  );
}
