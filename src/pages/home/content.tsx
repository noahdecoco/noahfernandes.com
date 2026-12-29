import type { Faq } from "../../components/FaqSection";
import type { Review } from "../../components/ReviewsSection";
import { LIVE_MUSIC_PATH } from "../../config";

// edit this file to change the home page's videos, offerings, reviews and FAQ
// (contact details, socials and menus live in src/config.ts)

// YouTube video IDs (the part after watch?v= in the link).
// the cover is a frame from the middle of the video (maxres1/2/3 = early/middle/late),
// so it skips the text on the YouTube thumbnail. add `frame: "maxres1"` to pick another.
export type Video = { id: string; title: string; frame?: string };

export const VIDEOS: Video[] = [
  { id: "QKBYHoLNZ9U", title: "A Sound Journey from Ashram to Jungle" },
  { id: "oRT6zA0aBbU", title: "Calm your anxious mind" },
  { id: "Lhbb1zT3tX4", title: "Guitar melody for the spring sun" },
  { id: "2OI-pz6DttQ", title: "Healing Bansuri Melodies" },
];

export type Offering = {
  title: string;
  body: string;
  link?: { label: string; href: string };
  note?: string; // where Noah plays this now, shown small below the text
};

// what people book Noah's music for, in a row
export const OFFERINGS: Offering[] = [
  {
    title: "Ceremonies & Retreats",
    body: "Live music for ceremonies, retreats and breathwork sessions. Noah plays in the moment, and supports the people, the space and the facilitators he works with.",
    note: "Part of the Alegria Retreats team",
    link: { label: "More about music for retreats", href: LIVE_MUSIC_PATH },
  },
  {
    title: "Sound Journeys",
    body: "You lie down and listen while Noah plays voice, flute, guitar, drums and other instruments live. For yoga studios, small groups and private gatherings.",
    note: "Tuesdays at 7pm at Rumah Yoga, Amsterdam",
  },
  {
    title: "Live-Looping Sets",
    body: "Music built up live with a looper, layer by layer, for ecstatic dances, festivals and events.",
  },
];

// the one-on-one work, shown further down the home page and on the journeys page
export const PRIVATE_JOURNEY = {
  title: "Private Sound Journeys",
  body: "A one-on-one moment to slow down and find what's true for you. The answer is often already inside you, but it's buried under the noise of the mind. With live sound and music, combined with parts-work (Internal Family Systems), Noah helps you quiet that noise, so you can see your next steps.",
  // how people often arrive, and what they leave with
  from: [
    "at a crossroads",
    "stuck",
    "indecisive",
    "anxious",
    "heavy",
    "pulled in two directions",
  ],
  to: [
    "clarity on your next steps",
    "calm",
    "confidence",
    "flow",
    "movement",
    "new energy",
  ],
};

// short quotes from Google reviews of private sessions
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
    a: "Yes. Fill in the form below with the date, location, type of session and number of people, and Noah will take it from there.",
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
    q: "How can I hear Noah's music first?",
    a: "Watch his live videos on YouTube above, or listen to his studio productions on Spotify.",
  },
  {
    q: "How do I book a private journey?",
    a: 'Choose "Private journey" in the form below and share a little about where you are right now. Noah will get back to you to find a time.',
  },
];
