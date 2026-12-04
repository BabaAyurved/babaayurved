"use client";

import { useEffect, useState, useSyncExternalStore, type FormEvent } from "react";
import { Quote, Star } from "lucide-react";
import { motion } from "motion/react";
import { usePrefersReducedMotion } from "@/components/motion/usePrefersReducedMotion";

type Review = { id: string; rating: number; body: string };
const reviewEvent = "baba-product-review-saved";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(reviewEvent, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(reviewEvent, callback);
  };
}

function parseReviews(raw: string): Review[] {
  try {
    const value: unknown = JSON.parse(raw);
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

export function ProductReviews({ productId }: { productId: string }) {
  const storageKey = `baba-product-reviews:${productId}`;
  const raw = useSyncExternalStore(subscribe, () => {
    try {
      return localStorage.getItem(storageKey) ?? "[]";
    } catch {
      return "[]";
    }
  }, () => "[]");
  const reviews = parseReviews(raw);
  const [message, setMessage] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reducedMotion = usePrefersReducedMotion();
  const reviewCount = reviews.length;
  const currentIndex = activeIndex % Math.max(1, reviewCount);
  const activeReview = reviews[currentIndex];

  useEffect(() => {
    if (paused || reducedMotion || reviewCount < 2) return;
    const timer = window.setInterval(() => setActiveIndex((index) => (index + 1) % reviewCount), 6000);
    return () => window.clearInterval(timer);
  }, [paused, reducedMotion, reviewCount]);

  function submitReview(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const body = String(data.get("body") ?? "").trim();
    const rating = Number(data.get("rating"));
    if (!body || body.length > 1000 || !Number.isInteger(rating) || rating < 1 || rating > 5) {
      setMessage("Enter a rating and a review of up to 1,000 characters.");
      return;
    }
    try {
      const previous = parseReviews(localStorage.getItem(storageKey) ?? "[]");
      localStorage.setItem(storageKey, JSON.stringify([{ id: crypto.randomUUID(), body, rating }, ...previous]));
      setActiveIndex(0);
      setPaused(true);
      window.dispatchEvent(new Event(reviewEvent));
      event.currentTarget.reset();
      setMessage("Review saved on this device.");
    } catch {
      setMessage("Your review could not be saved. Check that browser storage is available.");
    }
  }

  return (
    <section id="reviews" aria-labelledby="reviews-heading" className="mb-10 scroll-mt-24 rounded-2xl border border-brand-sand bg-brand-cream px-5 py-8 sm:mb-14 sm:px-8 sm:py-12">
      <div className="grid items-center gap-6 md:grid-cols-2 md:gap-12">
        <div>
          <h2 id="reviews-heading" className="font-serif text-3xl sm:text-4xl">Product reviews</h2>
          <p className="mt-3">{reviewCount ? `${reviewCount} ${reviewCount === 1 ? "review" : "reviews"} saved on this device.` : "Share your experience with this product."}</p>
          {reviewCount > 1 && (
            <div className="mt-4 flex flex-wrap items-center gap-2">
              {reviews.map(({ id }, index) => (
                <button key={id} type="button" onClick={() => { setActiveIndex(index); setPaused(true); }} aria-label={`View review ${index + 1}`} aria-pressed={currentIndex === index} className="grid size-8 place-items-center rounded-full focus-visible:outline-2">
                  <span className={`h-2.5 rounded-full ${currentIndex === index ? "w-6 bg-brand-primary" : "w-2.5 bg-brand-primary/35"}`} />
                </button>
              ))}
              {!reducedMotion && <button type="button" onClick={() => setPaused(!paused)} className="text-sm underline underline-offset-4">{paused ? "Play" : "Pause"} rotation</button>}
            </div>
          )}
        </div>
        <div className="min-w-0 rounded-xl border border-brand-sand bg-white p-6 shadow-sm sm:p-8">
          {activeReview ? (
            <motion.figure key={activeReview.id} initial={reducedMotion ? false : { opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.25 }}>
              <div role="img" aria-label={`${activeReview.rating} out of 5 stars`} className="flex gap-1 text-[#8C5E28]">
                {Array.from({ length: 5 }, (_, index) => <Star key={index} size={19} aria-hidden="true" fill={index < activeReview.rating ? "currentColor" : "none"} />)}
              </div>
              <blockquote className="mt-4 whitespace-pre-wrap wrap-break-word font-serif text-xl leading-relaxed sm:text-2xl">{activeReview.body}</blockquote>
              <figcaption className="mt-4 border-t border-brand-sand pt-3 text-sm">Review {currentIndex + 1} of {reviewCount}</figcaption>
            </motion.figure>
          ) : (
            <div>
              <Quote size={24} aria-hidden="true" className="text-brand-primary/55" />
              <p className="mt-3 font-serif text-2xl">Be the first to review</p>
              <p className="mt-2 text-sm">No reviews for this product on this device yet.</p>
            </div>
          )}
        </div>
      </div>
      <details className="mt-6 rounded-xl border border-brand-sand bg-white">
        <summary className="cursor-pointer px-5 py-4 font-semibold">Write a review</summary>
        <form onSubmit={submitReview} className="space-y-3 px-5 pb-5">
          <p className="text-sm">Reviews are saved in this browser.</p>
          <label className="flex items-center gap-3">
            Rating
            <select name="rating" className="rounded-lg border border-brand-sand px-3 py-2" defaultValue="5">
              {[5, 4, 3, 2, 1].map((rating) => <option key={rating} value={rating}>{rating} out of 5</option>)}
            </select>
          </label>
          <label className="block">
            Your review
            <textarea name="body" required maxLength={1000} rows={3} className="mt-1 block w-full rounded-lg border border-brand-sand p-3" />
          </label>
          <button type="submit" className="rounded-lg bg-brand-primary px-4 py-2 font-semibold text-brand-ivory">Save review</button>
          <p role="status" className="text-sm">{message}</p>
        </form>
      </details>
    </section>
  );
}
