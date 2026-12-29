import image from "../../../assets/goa-river-palms.jpg";
import Section from "../../../components/layout/Section";
import SectionTitle from "../../../components/layout/SectionTitle";
import { EMAIL } from "../../../config";
import { linkClass, primaryButton } from "../../../styles";

export default function BookMusic() {
  return (
    <Section id="book" image={image} overlay="bg-bark/80">
      <div className="max-w-xl mx-auto text-center">
        <SectionTitle spacing="mb-6">Tell me about your retreat</SectionTitle>
        <p className="font-body text-bone/80 text-base sm:text-lg leading-relaxed">
          Send me the date, the place, the size of your group and what you have
          in mind, and I'll get back to you.
        </p>
        <a href="/#contact" className={`${primaryButton} mt-8`}>
          Get in touch
        </a>
        <p className="font-body text-bone/65 text-sm mt-8">
          Or email me at{" "}
          <a href={`mailto:${EMAIL}`} className={linkClass}>
            {EMAIL}
          </a>
        </p>
      </div>
    </Section>
  );
}
