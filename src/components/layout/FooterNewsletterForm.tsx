"use client";

import { useId, useState, type FormEvent } from "react";
import { Send } from "lucide-react";

export function FooterNewsletterForm({ variant = "footer" }: { variant?: "footer" | "product" }) {
  const inputId = useId();
  const isProduct = variant === "product";
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "submitted" | "error">("idle");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const address = email.trim();
    if (!address) return;
    try {
      const key = "baba-newsletter-emails";
      const saved: string[] = JSON.parse(localStorage.getItem(key) ?? "[]");
      if (!saved.some((entry) => entry.toLowerCase() === address.toLowerCase())) {
        localStorage.setItem(key, JSON.stringify([...saved, address]));
      }
      setStatus("submitted");
    } catch {
      setStatus("error");
    }
  }

  if (status === "submitted") {
    return (
      <p className={`font-sans text-sm ${isProduct ? "text-brand-primary" : "text-brand-sand"}`} role="status">
        Thanks. Your email is saved in this browser.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={isProduct ? "mx-auto grid max-w-xl gap-2 sm:grid-cols-[1fr_auto]" : "relative max-w-sm"}>
      <label htmlFor={inputId} className="sr-only">
        Email address
      </label>
      <input
        id={inputId}
        type="email"
        autoComplete="email"
        required
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        placeholder="Your email address"
        className={isProduct ? "min-h-12 w-full rounded-lg border border-brand-sand bg-white px-4 text-brand-primary" : "min-h-11 w-full rounded-sm border border-solid border-brand-sand/40 bg-[#3E240C]/50 px-4 pr-12 font-sans text-sm text-brand-ivory placeholder:text-brand-sand/82 outline-none transition-colors duration-(--duration-calm) focus-visible:border-brand-sand focus-visible:ring-2 focus-visible:ring-brand-sand/50"}
        // Some extensions (password managers, anti-phishing shields) tag email/
        // password inputs before React hydrates, causing a cosmetic, extension-
        // only className mismatch. See the same note on <body> in layout.tsx.
        suppressHydrationWarning
      />
      <button
        type="submit"
        aria-label="Subscribe"
        className={isProduct ? "min-h-12 rounded-lg bg-brand-primary px-7 font-semibold text-brand-ivory hover:bg-brand-primary/90" : "absolute right-1.5 top-1.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand-sand text-brand-primary transition-transform duration-(--duration-calm) hover:scale-105 hover:bg-brand-ivory"}
      >
        {isProduct ? "Subscribe" : <Send aria-hidden size={14} strokeWidth={1.75} />}
      </button>
      {status === "error" && <p role="alert" className="mt-2 text-sm sm:col-span-2">Your email could not be saved. Check that browser storage is available.</p>}
    </form>
  );
}
