"use client";

import { track } from "@vercel/analytics";
import type { ComponentProps } from "react";

import { isExternal } from "@/lib/utils";

type TrackLinkProps = ComponentProps<"a"> & {
  href: string;
  event: string;
  eventData?: Record<string, string>;
};

export function TrackLink({ href, event, eventData, onClick, ...props }: TrackLinkProps) {
  const external = isExternal(href);
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      {...props}
      onClick={(e) => {
        track(event, eventData);
        onClick?.(e);
      }}
    />
  );
}
