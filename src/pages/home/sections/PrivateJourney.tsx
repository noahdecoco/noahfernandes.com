import privateImage from "../../../assets/journey-room-instruments.jpg";
import Section from "../../../components/layout/Section";
import SectionTitle from "../../../components/layout/SectionTitle";
import { JOURNEYS_PATH } from "../../../config";
import { ghostButton } from "../../../styles";
import { PRIVATE_JOURNEY } from "../content";

// the one-on-one work in short, everything else is on its own page
export default function PrivateJourney() {
  return (
    <Section id="private" image={privateImage} overlay="bg-bark/85">
      <div className="max-w-2xl">
        <SectionTitle kicker="One-on-one" align="left" spacing="mb-6">
          {PRIVATE_JOURNEY.title}
        </SectionTitle>
        <p className="font-body text-bone/75 text-base sm:text-lg leading-relaxed">
          {PRIVATE_JOURNEY.body}
        </p>
        <a href={JOURNEYS_PATH} className={`${ghostButton} mt-8`}>
          More about private journeys
        </a>
      </div>
    </Section>
  );
}
