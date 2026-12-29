import Section from "../../../components/layout/Section";
import SectionTitle from "../../../components/layout/SectionTitle";
import VideoCard from "../../home/sections/VideoCard";
import { SAMPLES } from "../content";

export default function Hear() {
  return (
    <Section
      id="hear"
      className="border-t border-bone/10"
      padding="py-20 sm:py-24"
      glow="radial-gradient(ellipse 55% 60% at 80% 40%, rgba(74,93,58,0.28), transparent 70%)"
    >
      <SectionTitle kicker="Recorded live" align="left" spacing="mb-10 sm:mb-12">
        Hear the music
      </SectionTitle>
      <div className="grid gap-6 md:grid-cols-2">
        {SAMPLES.map((v) => (
          <VideoCard key={v.id} {...v} />
        ))}
      </div>
    </Section>
  );
}
