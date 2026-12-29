import FaqSection from "../../components/FaqSection";
import PageLayout from "../../components/layout/PageLayout";
import { FAQS } from "./content";
import AboutNoah from "./sections/AboutNoah";
import BookMusic from "./sections/BookMusic";
import Hear from "./sections/Hear";
import Hero from "./sections/Hero";
import Settings from "./sections/Settings";
import Together from "./sections/Together";

// for retreat centres, facilitators and ceremony holders who look for a musician
export default function LiveMusicPage() {
  return (
    <PageLayout page="live-music" cta={{ label: "Book", href: "/#contact" }}>
      <Hero />
      <Hear />
      <Settings />
      <Together />
      <AboutNoah />
      <FaqSection title="Questions" faqs={FAQS} />
      <BookMusic />
    </PageLayout>
  );
}
