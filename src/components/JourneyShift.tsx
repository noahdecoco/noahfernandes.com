import { PRIVATE_JOURNEY } from "../pages/home/content";
import Wave from "./Wave";

// how people often arrive at a private journey, and what they leave with.
// the dot stays attached to the word before it, so lines never start with one.
export default function JourneyShift({ className = "" }: { className?: string }) {
  const { from, to } = PRIVATE_JOURNEY;
  return (
    <div
      className={`border-l-2 border-ochre/60 bg-bark/50 backdrop-blur-sm p-6 sm:p-8 ${className}`}
    >
      <p className="font-body text-bone/50 text-xs uppercase tracking-[0.3em]">
        You might arrive
      </p>
      <p className="font-display italic text-bone/55 text-xl sm:text-2xl leading-snug mt-3">
        {from.join(" · ")}
      </p>
      <Wave className="h-5 my-6 text-ochre/70" />
      <p className="font-body text-ochre/80 text-xs uppercase tracking-[0.3em]">
        And leave with
      </p>
      <p className="font-display italic text-bone text-2xl sm:text-3xl leading-snug mt-3">
        {to.join(" · ")}
      </p>
    </div>
  );
}
