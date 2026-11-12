import { TrackLink } from "@/components/track-link";
import { withUtm } from "@/lib/utils";

const frameClass = "h-[640px] w-full rounded-2xl border border-white/15 md:h-[800px]";

export function LumaEmbed({ src, calendarUrl }: { src: string; calendarUrl?: string }) {
  if (src) {
    return (
      <iframe
        src={src}
        title="Superteam Thailand events calendar on Luma"
        loading="lazy"
        allowFullScreen
        className={`${frameClass} bg-black/40`}
      />
    );
  }

  return (
    <div
      className={`${frameClass} relative flex flex-col gap-3 overflow-hidden bg-black/45 p-4 backdrop-blur-sm sm:gap-4 sm:p-8`}
    >
      {Array.from({ length: 5 }, (_, i) => (
        <div
          key={i}
          aria-hidden
          className="flex flex-1 items-center gap-4 rounded-xl border border-white/10 bg-white/[0.04] p-4 sm:gap-6 sm:p-5"
        >
          <div className="flex w-14 shrink-0 flex-col gap-2 sm:w-20">
            <div className="h-3 w-3/4 rounded bg-white/15" />
            <div className="h-3 w-1/2 rounded bg-white/10" />
          </div>
          <div className="flex min-w-0 flex-1 flex-col gap-2.5">
            <div className="h-4 w-4/5 max-w-sm rounded bg-white/20" />
            <div className="h-3 w-3/5 max-w-60 rounded bg-white/10" />
          </div>
          <div className="aspect-square h-full max-h-24 shrink-0 rounded-lg bg-white/10" />
        </div>
      ))}
      <div className="absolute inset-0 grid place-items-center bg-gradient-to-b from-transparent via-black/40 to-transparent p-6 text-center">
        <p className="rounded-full border border-white/15 bg-black/70 px-5 py-2.5 text-sm font-medium text-ink sm:text-base">
          {calendarUrl ? (
            <TrackLink
              href={withUtm(calendarUrl, "events_section")}
              event="link_click"
              eventData={{ label: "Events", location: "events_section" }}
              className="underline-offset-4 hover:underline"
            >
              See upcoming events on Luma
            </TrackLink>
          ) : (
            "Event calendar coming soon"
          )}
        </p>
      </div>
    </div>
  );
}
