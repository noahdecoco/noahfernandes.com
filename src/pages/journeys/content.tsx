import type { Faq } from "../../components/FaqSection";
import { HIPSY_URL } from "../../config";
import { inlineLink } from "../../styles";

// edit this file to change the Safe and Sound Journeys page,
// which is about private journeys. group journeys live on Hipsy.

// the practical details, shown in a row under "What to Expect".
// leave price empty ("") to hide it.
export const PRACTICAL = {
  length: "1.5 to 2 hours, including the conversation before and after",
  where: "At Noah's space in Amsterdam, or in your own home",
  price: "",
};

export const STEPS = [
  {
    title: "Arrive",
    body: "Settle in, have some tea and talk about what's going on for you right now. There's time to ask anything you want to know.",
  },
  {
    title: "Set an intention",
    body: "Together we name what you're carrying and what you'd like to explore, so the journey can be shaped around it.",
  },
  {
    title: "Journey",
    body: "Lying down, the music holds you and Noah guides you inward. Whatever comes up is welcome: grief, stress, joy, laughter or simply rest.",
  },
  {
    title: "Come back",
    body: "We return slowly, talk about what you found, and how to take it into everyday life.",
  },
];

export const FAQS: Faq[] = [
  {
    q: "Do I need any experience?",
    a: "No. Most people come without having done anything like this before. Everything is explained at the start, and you can go at your own pace.",
  },
  {
    q: "Is this therapy?",
    a: "No. Journeys can be deeply healing, and Noah is a trained parts-work practitioner, but a journey is not a replacement for therapy or medical care. If you're going through something heavy, it can be a good companion to the support you already have.",
  },
  {
    q: "What should I bring?",
    a: "Comfortable clothes and some water. Mats, cushions and blankets are there. If the journey is at your home, all you need is a quiet space where you can lie down.",
  },
  {
    q: "Do you also hold group journeys?",
    a: (
      <>
        Yes. Group sound journeys, breathwork concerts and movement sessions
        are listed on{" "}
        <a
          href={HIPSY_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={inlineLink}
        >
          Hipsy
        </a>
        , where you can book a place.
      </>
    ),
  },
];
