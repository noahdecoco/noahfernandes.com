import image from "../../../assets/journey-room-instruments.jpg";
import Section from "../../../components/layout/Section";
import SectionTitle from "../../../components/layout/SectionTitle";
import { SETTINGS } from "../content";

export default function Settings() {
  return (
    <Section id="settings" image={image} overlay="bg-bark/85">
      <SectionTitle kicker="Where Noah plays" align="left">
        Music that supports your work
      </SectionTitle>
      <div className="grid gap-12 md:grid-cols-3 md:gap-10">
        {SETTINGS.map((s) => (
          <div key={s.title} className="border-l border-ochre/30 pl-6">
            <h3 className="font-display italic text-bone text-2xl sm:text-3xl leading-tight">
              {s.title}
            </h3>
            <p className="font-body text-bone/75 text-base leading-relaxed mt-4">
              {s.body}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}
