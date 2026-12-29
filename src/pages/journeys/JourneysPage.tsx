import FaqSection from "../../components/FaqSection";
import PageLayout from "../../components/layout/PageLayout";
import ReviewsSection from "../../components/ReviewsSection";
import { GOOGLE_REVIEWS_URL } from "../../config";
import { REVIEWS } from "../home/content";
import { FAQS } from "./content";
import BookJourney from "./sections/BookJourney";
import ForYou from "./sections/ForYou";
import Hero from "./sections/Hero";
import Intro from "./sections/Intro";
import Options from "./sections/Options";
import WhatToExpect from "./sections/WhatToExpect";

export default function JourneysPage() {
  return (
    <PageLayout
      page="journeys"
      cta={{ label: "Book a journey", shortLabel: "Book", href: "/#contact" }}
    >
      <Hero />
      <Intro />
      <ForYou />
      <WhatToExpect />
      <Options />
      <ReviewsSection
        kicker="From private journeys"
        reviews={REVIEWS}
        link={{ label: "Read all reviews on Google", href: GOOGLE_REVIEWS_URL }}
        className="border-t border-bone/10"
      />
      <FaqSection title="Questions" faqs={FAQS} />
      <BookJourney />
    </PageLayout>
  );
}
