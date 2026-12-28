import offeringsImage from "../../../assets/journey-room-mats.jpg";
import Section from "../../../components/layout/Section";
import SectionTitle from "../../../components/layout/SectionTitle";
import { primaryButton } from "../../../styles";
import { OFFERINGS } from "../content";

// what people book Noah's music for
export default function Offerings() {
  return (
    <Section id="offerings" image={offeringsImage} overlay="bg-bark/85">
      <SectionTitle kicker="Where Noah plays" align="left">
        Book his music
      </SectionTitle>

      <div className="grid gap-12 md:grid-cols-3 md:gap-10">
        {OFFERINGS.map((o) => (
          <div key={o.title} className="border-l border-ochre/30 pl-6">
            <h3 className="font-display italic text-bone text-2xl sm:text-3xl leading-tight">
              {o.title}
            </h3>
            <p className="font-body text-bone/75 text-base leading-relaxed mt-4">
              {o.body}
            </p>
            {o.note && (
              <p className="font-body text-ochre text-sm leading-relaxed mt-4">
                {o.note}
              </p>
            )}
          </div>
        ))}
      </div>

      <div className="mt-14 sm:mt-20">
        <a href="/#contact" className={primaryButton}>
          Book Noah
        </a>
      </div>
    </Section>
  );
}
