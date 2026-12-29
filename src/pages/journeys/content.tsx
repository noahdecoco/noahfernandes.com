import type { Faq } from "../../components/FaqSection";
import { inlineLink } from "../../styles";

// edit this file to change the Safe and Sound Journeys page,
// which is about private journeys.

// the practical details, shown in a row under "What to Expect"
export const PRACTICAL = {
  length: "1.5 to 2 hours, including the conversation before and after",
  where: "Amsterdam Noord. Home visits on request, for an additional fee",
};

// the two ways to book, with their prices
export const OPTIONS = [
  {
    title: "One session",
    price: "€150",
    priceNote: "Introductory price until 31 March 2027, then €200",
    body: "A complete journey on its own. You arrive, go inwards with the music, and have time afterwards to talk about what you found.",
  },
  {
    title: "Three sessions",
    price: "€450",
    priceNote: "Introductory price until 31 March 2027, then €540",
    body: "For when you want to spend more time with what comes up. In the first session you slow down and see what's there, in the second you go deeper, and in the third you look at how to bring it into your life. We plan them two to three weeks apart.",
  },
];

export const STEPS = [
  {
    title: "Arrive",
    body: "Settle in, have some tea and talk about what's going on for you right now. There's time to ask anything you want to know.",
  },
  {
    title: "Set an intention",
    body: "With parts-work, you look at what's going on inside and what you'd like to explore. This helps you open up, so you can receive the music.",
  },
  {
    title: "Journey",
    body: "Lying down, the music holds you and Noah guides you inward. Whatever comes up is welcome: grief, stress, joy, laughter or simply rest.",
  },
  {
    title: "Come back",
    body: "We return slowly and come back to the parts-work, to look at what the music brought up, what your next steps might be, and how to take it into everyday life.",
  },
];

export const FAQS: Faq[] = [
  {
    q: "What is the difference between a sound bath and a sound journey?",
    a: "In a sound bath, you lie down and let the sound of instruments like singing bowls and gongs wash over you. It's mostly about rest, relaxation and letting go. A sound journey goes a step further: the music moves with you and Noah guides you inward, so there's room for exploration and insight, not only rest. In a private journey there is also parts-work before and after the music, so you can open up to it, and then find clarity on your next steps.",
  },
  {
    q: "Why music?",
    a: "Music reaches places that words often can't. When your mind won't stop thinking, talking about it can keep you in your head. Music gives the mind something to rest on, so you can slow down and feel what's there. And because Noah plays live, the music follows you in the moment, instead of a fixed recording.",
  },
  {
    q: "Do I need any experience?",
    a: "No. Most people come without having done anything like this before. Everything is explained at the start, and you can go at your own pace.",
  },
  {
    q: "Should I book one session or three?",
    a: "If this is new to you, start with one and see how it feels. If you'd like to continue afterwards, your first session counts towards the package of three.",
  },
  {
    q: "Is this therapy?",
    a: "No. Journeys can be deeply healing, and Noah is a trained parts-work practitioner, but a journey is not a replacement for therapy or medical care. If you're going through something heavy, it can be a good companion to the support you already have.",
  },
  {
    q: "What should I bring?",
    a: "Nothing at all. Mats, cushions, blankets, tea and water are all there. Just wear something comfortable.",
  },
  {
    q: "Do you also guide truffle journeys?",
    a: "Yes, depending on the person and their situation. If this is something that interests you, get in touch and we can see together whether working with truffles is good for you.",
  },
  {
    q: "Do you also hold group journeys?",
    a: (
      <>
        Yes.{" "}
        <a href="/#contact" className={inlineLink}>
          Get in touch
        </a>{" "}
        for more information, or{" "}
        <a href="/#newsletter" className={inlineLink}>
          sign up for the newsletter
        </a>{" "}
        to stay up to date.
      </>
    ),
  },
];
