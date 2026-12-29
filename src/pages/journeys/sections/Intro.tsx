import Section from "../../../components/layout/Section";
import SectionTitle from "../../../components/layout/SectionTitle";
import { linkClass } from "../../../styles";
import { VIDEOS } from "../../home/content";
import VideoCard from "../../home/sections/VideoCard";

// who Noah is and what the music sounds like, before anything else
export default function Intro() {
  return (
    <Section
      padding="py-20 sm:py-24"
      glow="radial-gradient(ellipse 55% 60% at 20% 40%, rgba(74,93,58,0.28), transparent 70%), radial-gradient(ellipse 45% 50% at 85% 70%, rgba(62,58,94,0.30), transparent 70%)"
    >
      <div className="grid gap-12 md:grid-cols-[5fr_6fr] md:gap-16 items-center">
        <div className="font-body text-bone/75 text-base sm:text-lg leading-relaxed space-y-5">
          <SectionTitle kicker="The music" align="left" spacing="mb-6">
            <span className="block text-balance">Played live for you</span>
          </SectionTitle>
          <p>
            Noah is a musician from Goa, based in Amsterdam. In a private
            journey you lie down, and he plays voice, flute, guitar and drums
            for you in the moment. The music follows you, so every journey
            sounds different.
          </p>
          <p>
            Before the music, he uses parts-work (Internal Family Systems) to
            help you notice what's going on inside, so you can open up to
            receive the music. Afterwards you come back to it together, and
            look at what the music brought up. Noah is a trained parts-work
            practitioner.
          </p>
          <a href="/#about" className={`${linkClass} inline-block`}>
            More about Noah
          </a>
        </div>
        <VideoCard {...VIDEOS[0]} />
      </div>
    </Section>
  );
}
