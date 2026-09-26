"use client";

import { track } from "@vercel/analytics";
import { useId, useState } from "react";

import { ArrowRightIcon } from "@/components/icons";

export function SignupForm() {
  const [submitted, setSubmitted] = useState(false);
  const inputId = useId();

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        track("newsletter_submit");
        setSubmitted(true);
        e.currentTarget.reset();
      }}
      className="w-full max-w-[449px]"
    >
      <label htmlFor={inputId} className="sr-only">
        Email address
      </label>
      <div className="relative">
        <input
          id={inputId}
          type="email"
          name="email"
          required
          autoComplete="email"
          placeholder="Enter your email"
          onChange={() => submitted && setSubmitted(false)}
          className="h-12 w-full rounded-lg bg-white pr-14 pl-4 text-[15px] text-neutral-900 placeholder:text-neutral-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-cta focus-visible:ring-offset-2 focus-visible:ring-offset-black/40 lg:h-[46px] lg:text-sm"
        />
        <button
          type="submit"
          aria-label="Subscribe to community updates"
          className="absolute top-1/2 right-1 grid size-11 -translate-y-1/2 place-items-center rounded-md text-neutral-900 transition-colors hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-cta"
        >
          <ArrowRightIcon className="size-5" />
        </button>
      </div>
      <p role="status" aria-live="polite" className="mt-3 min-h-5 text-center text-sm text-ink">
        {submitted ? "Thanks! You're on the list for Superteam Thailand updates." : ""}
      </p>
    </form>
  );
}
