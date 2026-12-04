import guitarImage from "../../../assets/journey-guitar-close.jpg";
import talkImage from "../../../assets/journey-conversation.jpg";
import Section from "../../../components/layout/Section";
import SectionTitle from "../../../components/layout/SectionTitle";
import { PRACTICAL, STEPS } from "../content";

// the practical details, in the order shown. price is hidden while empty.
const DETAILS = [
  { label: "Length", value: PRACTICAL.length },
  { label: "Where", value: PRACTICAL.where },
  { label: "Price", value: PRACTICAL.price },
].filter((d) => d.value);

export default function WhatToExpect() {
  return (
    <Section
      id="expect"
      className="border-t border-bone/10"
      glow="radial-gradient(ellipse 60% 55% at 15% 60%, rgba(62,58,94,0.32), transparent 70%)"
    >
      <div className="grid gap-12 md:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] md:gap-16 items-start">
      <div>
      <SectionTitle kicker="What a journey is like" align="left">
        What to Expect
      </SectionTitle>
      <ol className="space-y-10">
        {STEPS.map((s, i) => (
          <li key={s.title} className="flex gap-6 sm:gap-8">
            <span className="font-display italic text-ochre text-3xl sm:text-4xl leading-none w-8 shrink-0">
              {i + 1}
            </span>
            <div>
              <h3 className="font-display italic text-bone text-xl sm:text-2xl leading-tight">
                {s.title}
              </h3>
              <p className="font-body text-bone/70 text-base leading-relaxed mt-2">
                {s.body}
              </p>
            </div>
          </li>
        ))}
      </ol>
      <dl className="grid gap-6 sm:grid-cols-2 mt-14 pt-10 border-t border-bone/10">
        {DETAILS.map((d) => (
          <div key={d.label}>
            <dt className="font-body text-ochre/80 text-xs uppercase tracking-[0.3em]">
              {d.label}
            </dt>
            <dd className="font-body text-bone/75 text-base leading-relaxed mt-2">
              {d.value}
            </dd>
          </div>
        ))}
      </dl>
      </div>
      <div className="space-y-6 md:space-y-10 -mx-6 w-[calc(100%+3rem)] md:mx-0 md:w-[calc(100%+4rem)] lg:w-[calc(100%+10rem)] md:mt-32">
        <img
          src={talkImage}
          alt="Noah sitting on the floor talking with someone before a journey"
          loading="lazy"
          className="w-full aspect-[4/3] object-cover"
        />
        <img
          src={guitarImage}
          alt="Noah playing guitar beside someone lying on a mat with an eye mask"
          loading="lazy"
          className="w-full aspect-square object-cover"
        />
      </div>
      </div>
    </Section>
  );
}
