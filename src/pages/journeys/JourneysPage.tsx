import FaqSection from "../../components/FaqSection";
import PageLayout from "../../components/layout/PageLayout";
import ReviewsSection from "../../components/ReviewsSection";
import { GOOGLE_REVIEWS_URL } from "../../config";
import { REVIEWS } from "../home/content";
import { FAQS } from "./content";
import GroupJourneys from "./sections/GroupJourneys";
import Guide from "./sections/Guide";
import Hero from "./sections/Hero";
import Intro from "./sections/Intro";
import WhatToExpect from "./sections/WhatToExpect";

export default function JourneysPage() {
  return (
    <PageLayout
      page="journeys"
      cta={{ label: "Book a journey", shortLabel: "Book", href: "/#contact" }}
    >
      <Hero />
      <Intro />
      <WhatToExpect />
      <ReviewsSection
        kicker="From private journeys"
        reviews={REVIEWS}
        link={{ label: "Read all reviews on Google", href: GOOGLE_REVIEWS_URL }}
        className="border-t border-bone/10"
      />
      <FaqSection title="Questions" faqs={FAQS} />
      <GroupJourneys />
      <Guide />
    </PageLayout>
  );
}
