import Section from "../../../components/layout/Section";
import SectionTitle from "../../../components/layout/SectionTitle";
import { primaryButton } from "../../../styles";
import { OPTIONS } from "../content";

// one session or a package of three, with prices
export default function Options() {
  return (
    <Section
      id="prices"
      className="border-t border-bone/10"
      glow="radial-gradient(ellipse 55% 60% at 80% 40%, rgba(201,150,44,0.16), transparent 70%)"
    >
      <SectionTitle kicker="Prices" align="left">
        One session or three
      </SectionTitle>
      <div className="grid gap-6 md:grid-cols-2 md:gap-8">
        {OPTIONS.map((o) => (
          <div
            key={o.title}
            className="border-l-2 border-ochre/60 bg-bark/50 p-6 sm:p-8"
          >
            <h3 className="font-display italic text-bone text-2xl sm:text-3xl leading-tight">
              {o.title}
            </h3>
            <p className="font-display italic text-ochre text-3xl sm:text-4xl mt-4">
              {o.price}
            </p>
            <p className="font-body text-bone/60 text-sm mt-2">{o.priceNote}</p>
            <p className="font-body text-bone/75 text-base leading-relaxed mt-5">
              {o.body}
            </p>
          </div>
        ))}
      </div>
      <a href="/#contact" className={`${primaryButton} mt-10 sm:mt-12`}>
        Book a private journey
      </a>
    </Section>
  );
}
