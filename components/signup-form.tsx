"use client";

import { track } from "@vercel/analytics";
import { useId, useState, type FormEvent } from "react";

import { ArrowRightIcon } from "@/components/icons";

type Status = "idle" | "loading" | "success" | "error" | "invalid";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const messages: Record<Status, string> = {
  idle: "",
  loading: "",
  success: "you're in! 🎉",
  error: "something went wrong, try again",
  invalid: "please enter a valid email",
};

export function SignupForm() {
  const [status, setStatus] = useState<Status>("idle");
  const inputId = useId();

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const email = String(data.get("email") ?? "").trim();
    const website = String(data.get("website") ?? "");

    if (!EMAIL_PATTERN.test(email)) {
      setStatus("invalid");
      return;
    }

    const url = process.env.NEXT_PUBLIC_SIGNUP_URL;
    if (!url) {
      setStatus("error");
      return;
    }

    setStatus("loading");
    try {
      // text/plain keeps this a "simple" request: Apps Script can't answer a CORS preflight.
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ email, source: "website-footer", website }),
      });
      const json = await res.json();
      if (json?.ok !== true) throw new Error("Signup rejected");
      track("newsletter_submit");
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  const loading = status === "loading";

  return (
    <form onSubmit={handleSubmit} noValidate className="w-full max-w-[449px]">
      <label htmlFor={inputId} className="sr-only">
        Email address
      </label>
      {/* Honeypot: hidden from people, filled in by bots. */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <input type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>
      <div className="relative">
        <input
          id={inputId}
          type="email"
          name="email"
          required
          autoComplete="email"
          placeholder="Enter your email"
          aria-invalid={status === "invalid" || undefined}
          onChange={() => status !== "idle" && !loading && setStatus("idle")}
          className="h-12 w-full rounded-lg bg-white pr-14 pl-4 text-[15px] text-neutral-900 placeholder:text-neutral-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-cta focus-visible:ring-offset-2 focus-visible:ring-offset-black/40 lg:h-[46px] lg:text-sm"
        />
        <button
          type="submit"
          disabled={loading}
          aria-label="Subscribe to community updates"
          className="absolute top-1/2 right-1 grid size-11 -translate-y-1/2 place-items-center rounded-md text-neutral-900 transition-colors hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-cta disabled:cursor-wait disabled:opacity-50"
        >
          <ArrowRightIcon className={`size-5 ${loading ? "animate-pulse" : ""}`} />
        </button>
      </div>
      <p role="status" aria-live="polite" className="mt-3 min-h-5 text-center text-sm text-ink">
        {messages[status]}
      </p>
    </form>
  );
}
