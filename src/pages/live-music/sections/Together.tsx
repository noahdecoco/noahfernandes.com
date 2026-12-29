import Section from "../../../components/layout/Section";
import SectionTitle from "../../../components/layout/SectionTitle";
import { DETAILS, STEPS } from "../content";

// how working with a facilitator goes, and the practical details
export default function Together() {
  return (
    <Section glow="radial-gradient(ellipse 60% 55% at 15% 60%, rgba(62,58,94,0.32), transparent 70%)">
      <SectionTitle kicker="For facilitators" align="left">
        Working together
      </SectionTitle>
      <div className="grid gap-14 md:grid-cols-[6fr_5fr] md:gap-16 items-start">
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
                <p className="font-body text-bone/75 text-base leading-relaxed mt-2">
                  {s.body}
                </p>
              </div>
            </li>
          ))}
        </ol>
        <dl className="border-l-2 border-ochre/60 bg-bark/50 p-6 sm:p-8 space-y-6">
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
    </Section>
  );
}
