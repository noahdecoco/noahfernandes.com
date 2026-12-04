import { useState, type ReactNode } from "react";
import type { EventItem } from "../lib/events";
import EventList from "./EventList";

// how many past events to show, most recent first
const PAST_LIMIT = 12;

// "Upcoming" and "Past" tabs above an event list.
// without any past events there is nothing to switch to, so only the upcoming part shows.
export default function EventTabs({
  upcoming,
  past,
}: {
  upcoming: ReactNode;
  past: EventItem[] | null;
}) {
  const [tab, setTab] = useState<"upcoming" | "past">("upcoming");
  if (!past || past.length === 0) return <>{upcoming}</>;

  const tabClass = (active: boolean) =>
    `font-body text-xs sm:text-sm uppercase tracking-[0.25em] pb-2 border-b transition-colors cursor-pointer ${
      active
        ? "text-ochre border-ochre"
        : "text-bone/50 border-transparent hover:text-bone"
    }`;

  return (
    <>
      <div role="tablist" className="flex gap-8 mb-6">
        <button
          type="button"
          role="tab"
          aria-selected={tab === "upcoming"}
          onClick={() => setTab("upcoming")}
          className={tabClass(tab === "upcoming")}
        >
          Upcoming
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === "past"}
          onClick={() => setTab("past")}
          className={tabClass(tab === "past")}
        >
          Past
        </button>
      </div>
      <div role="tabpanel">
        {tab === "upcoming" ? (
          upcoming
        ) : (
          <EventList events={past.slice(0, PAST_LIMIT)} past />
        )}
      </div>
    </>
  );
}
