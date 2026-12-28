import FaqSection from "../../components/FaqSection";
import { newsletterEnabled } from "../../components/forms/NewsletterForm";
import PageLayout from "../../components/layout/PageLayout";
import ReviewsSection from "../../components/ReviewsSection";
import { GOOGLE_REVIEWS_URL } from "../../config";
import { useEvents, usePastEvents } from "../../hooks/useEvents";
import { FAQS, REVIEWS } from "./content";
import About from "./sections/About";
import Contact from "./sections/Contact";
import Events from "./sections/Events";
import Hero from "./sections/Hero";
import Listen from "./sections/Listen";
import NewsletterBand from "./sections/NewsletterBand";
import Offerings from "./sections/Offerings";
import PrivateJourney from "./sections/PrivateJourney";
import Watch from "./sections/Watch";

export default function HomePage() {
  const events = useEvents();
  const pastEvents = usePastEvents();

  return (
    <PageLayout page="home" cta={{ label: "Book", href: "/#contact" }}>
      <Hero />
      <Watch />
      <Offerings />
      <Events events={events} past={pastEvents} />
      <Listen />
      {newsletterEnabled && <NewsletterBand />}
      <About />
      <PrivateJourney />
      <ReviewsSection
        kicker="From private journeys"
        reviews={REVIEWS}
        link={{ label: "Read all reviews on Google", href: GOOGLE_REVIEWS_URL }}
      />
      <FaqSection title="FAQ" faqs={FAQS} />
      <Contact />
    </PageLayout>
  );
}
