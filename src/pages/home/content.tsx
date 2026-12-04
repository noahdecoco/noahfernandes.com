import type { Faq } from "../../components/FaqSection";
import type { Review } from "../../components/ReviewsSection";
import { JOURNEYS_PATH } from "../../config";
import { inlineLink } from "../../styles";

// edit this file to change the home page's videos, offerings, reviews and FAQ
// (contact details, socials and menus live in src/config.ts)

// YouTube video IDs (the part after watch?v= in the link).
// the cover is a frame from the middle of the video (maxres1/2/3 = early/middle/late),
// so it skips the text on the YouTube thumbnail. add `frame: "maxres1"` to pick another.
export type Video = { id: string; title: string; frame?: string };

export const VIDEOS: Video[] = [
  { id: "oRT6zA0aBbU", title: "Calm your anxious mind" },
  { id: "QKBYHoLNZ9U", title: "A Sound Journey from Ashram to Jungle" },
  { id: "Lhbb1zT3tX4", title: "Guitar melody for the spring sun" },
  { id: "2OI-pz6DttQ", title: "Healing Bansuri Melodies" },
];

export type Offering = {
  title: string;
  body: string;
  link?: { label: string; href: string };
};

// the main offer, shown large at the top of Offerings
export const PRIVATE_JOURNEY = {
  title: "Private Sound Journeys",
  body: "A journey for you alone, or for you and the people close to you, shaped around where you are right now. Noah combines live sound and music with parts-work (Internal Family Systems), guiding you through that state and towards something new.",
  // how people often arrive, and what they leave with
  from: [
    "tired",
    "foggy",
    "anxious",
    "stressed",
    "stuck in your head",
    "indecisive",
    "disconnected from your emotions",
  ],
  to: [
    "clarity",
    "calm",
    "connection",
    "playfulness",
    "creativity",
    "confidence",
    "new energy",
    "hope",
  ],
};

// the other offerings, in a row below
export const OFFERINGS: Offering[] = [
  {
    title: "Group Sound Journeys",
    body: "Immersive, slowly unfolding live music that guides small groups on an inward journey, on its own or woven into breathwork, ceremonies and retreats.",
    link: { label: "Safe and Sound Journeys", href: JOURNEYS_PATH },
  },
  {
    title: "Live-Looping Sets",
    body: "Improvised sets with a looper and live instruments, for ecstatic dances, festivals, events and venues, carrying the crowd on an evolving musical journey.",
  },
  {
    title: "Tribe Gatherings",
    body: "Workshops and circles where we connect as a tribe through the power of music and rhythm, with voice, body percussion and unplugged instruments.",
  },
];

// short quotes from Google reviews of private sessions
// (the journeys page keeps its own quotes from the Hipsy group events)
export const REVIEWS: Review[] = [
  {
    quote:
      "Noah took me on a journey deep within myself. I met parts of me that were whispering and could finally meet them.",
    name: "Stefan",
  },
  {
    quote:
      "He creates a safe setting and makes you feel like you belong there.",
    name: "Robert",
  },
  {
    quote:
      "Safest 1:1 experience ever! Thanks to your guidance, safety, compassion and beautiful voice, I got to meet it on a deeper level than I ever did.",
    name: "Thomas",
  },
  {
    quote:
      "I truly went on a beautiful visual emotional journey that helped me have more confidence in my current process! And afterwards, I had so much more energy!",
    name: "Phie",
  },
  {
    quote: "I didn't realise how much I needed this until afterwards.",
    name: "Ella",
  },
  {
    quote:
      "Noah guided me through my inner world with his relaxing voice and his beautiful music.",
    name: "Calvin",
  },
  {
    quote:
      "His music and presence and space holding made me feel so safe and calm and open.",
    name: "Ine",
  },
];

export const FAQS: Faq[] = [
  {
    q: "What kind of music does Noah play?",
    a: "Mostly live looping, layering sounds in the moment. Every set is shaped by the people who are there, so no two are the same.",
  },
  {
    q: "Can I book Noah for my event or retreat?",
    a: "Yes. Fill in the form below with the date, location, type of session and number of people, and Noah will take it from there. He can also pair a sound journey with a Tribe Gathering, so your group gets to journey with the music and make it too.",
  },
  {
    q: "Does Noah offer private sessions?",
    a: 'Yes. Alongside events, Noah offers private sessions for individuals, couples and small groups, such as a sound journey or a private ceremony. Choose "Private session" in the form below and share what you\'re looking for.',
  },
  {
    q: "Where is Noah from?",
    a: "Noah is originally from Goa, India, and is mixed: half Indian, half French. He has lived in India and Singapore, and is now based in Amsterdam. If your event is elsewhere, get in touch to see what's possible.",
  },
  {
    q: "Does Noah bring his own equipment?",
    a: "Yes, he brings his own instruments and looping setup. Get in touch for his tech rider, so you know exactly what he needs from the venue.",
  },
  {
    q: "Does Noah consider plant medicine a drug?",
    a: (
      <>
        No. When plant medicine is used consciously, with intention and in a
        held ceremonial setting, Noah sees it as medicine, not a drug. Through{" "}
        <a href={JOURNEYS_PATH} className={inlineLink}>
          Safe and Sound Journeys
        </a>
        , he occasionally holds gentle ceremonies with truffle tea, which is
        legal in the Netherlands.
      </>
    ),
  },
  {
    q: "How can I hear Noah's music first?",
    a: "Watch his live-looping sets on YouTube below, or listen to his studio productions on Spotify.",
  },
];
