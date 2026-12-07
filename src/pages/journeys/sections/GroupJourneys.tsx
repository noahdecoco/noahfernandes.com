import Section from "../../../components/layout/Section";
import { ghostButton } from "../../../styles";

// group journeys are only mentioned here; people ask or follow the newsletter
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
            Noah also holds group sound journeys. Get in touch for more
            information, or sign up for the newsletter to stay up to date.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 shrink-0">
          <a href="/#contact" className={`${ghostButton} justify-center text-center`}>
            Get in touch
          </a>
          <a href="/#newsletter" className={`${ghostButton} justify-center text-center`}>
            Sign up for the newsletter
          </a>
        </div>
      </div>
    </Section>
  );
}
