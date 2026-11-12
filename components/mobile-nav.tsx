"use client";

import { useEffect, useId, useState } from "react";

import { TrackLink } from "@/components/track-link";
import type { NavItem } from "@/lib/site";
import { withUtm } from "@/lib/utils";

export function MobileNav({ items, ctaHref }: { items: NavItem[]; ctaHref: string }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((o) => !o)}
        className="relative z-50 -mr-2.5 grid size-11 place-items-center rounded-lg text-white focus-visible:outline-2 focus-visible:outline-white"
      >
        <span aria-hidden className="relative block h-3.5 w-6">
          <span
            className={`absolute left-0 h-0.5 w-6 rounded bg-current transition-transform duration-200 ${open ? "top-1.5 rotate-45" : "top-0"}`}
          />
          <span
            className={`absolute top-1.5 left-0 h-0.5 w-6 rounded bg-current transition-opacity duration-200 ${open ? "opacity-0" : "opacity-100"}`}
          />
          <span
            className={`absolute left-0 h-0.5 w-6 rounded bg-current transition-transform duration-200 ${open ? "top-1.5 -rotate-45" : "top-3"}`}
          />
        </span>
      </button>

      <div
        id={panelId}
        hidden={!open}
        className="fixed inset-0 z-40 overflow-y-auto bg-black/95 px-6 pt-24 pb-10 backdrop-blur-md"
      >
        <nav aria-label="Mobile">
          <ul className="flex flex-col gap-1">
            {items.map((item) => (
              <li key={item.href}>
                <TrackLink
                  href={withUtm(item.href, "mobile_nav")}
                  event="link_click"
                  eventData={{ label: item.label, location: "mobile_menu" }}
                  onClick={close}
                  className="block py-3 text-3xl font-semibold tracking-tight uppercase text-white"
                >
                  {item.label}
                </TrackLink>
              </li>
            ))}
          </ul>
          <TrackLink
            href={withUtm(ctaHref, "mobile_cta")}
            event="cta_click"
            eventData={{ location: "mobile_menu" }}
            onClick={close}
            className="mt-8 inline-flex min-h-12 items-center rounded-xl border-4 border-black bg-cta px-6 text-base font-extrabold tracking-wide uppercase text-white shadow-[0_0_21px_0_rgba(255,255,255,0.6)]"
          >
            Get in touch
          </TrackLink>
        </nav>
      </div>
    </div>
  );
}
