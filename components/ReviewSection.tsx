"use client";

import { useEffect, useState } from "react";
import type { FormEvent } from "react";

type Review = {
  id: string;
  name: string;
  city: string;
  treatment: string;
  rating: number;
  message: string;
  date: string;
};

const storageKey = "soma-house-reviews-v1";

export default function ReviewSection() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [rating, setRating] = useState("5");
  const [status, setStatus] = useState("");

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(storageKey);
      if (stored) {
        const parsed: unknown = JSON.parse(stored);
        if (Array.isArray(parsed)) setReviews(parsed as Review[]);
      }
    } catch {
      setStatus("Saved reviews could not be loaded in this browser.");
    }
  }, []);

  function submitReview(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const review: Review = {
      id: `${Date.now()}`,
      name: String(formData.get("name") ?? "").trim(),
      city: String(formData.get("city") ?? "").trim(),
      treatment: String(formData.get("treatment") ?? "").trim(),
      rating: Number(rating),
      message: String(formData.get("message") ?? "").trim(),
      date: new Intl.DateTimeFormat("en-IN", { year: "numeric", month: "short", day: "numeric" }).format(new Date()),
    };

    const updated = [review, ...reviews].slice(0, 20);
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(updated));
      setReviews(updated);
      setStatus("Your review is saved in this browser. It has not been sent to Soma House or shared publicly.");
      form.reset();
      setRating("5");
    } catch {
      setStatus("This browser could not save the review. You can still share it directly with the spa.");
    }
  }

  return <section className="review-section" aria-labelledby="review-title">
    <div className="wrap">
      <div className="review-heading">
        <div>
          <div className="eyebrow">YOUR EXPERIENCE</div>
          <h2 id="review-title">Write a review.</h2>
          <p>Share a note about a treatment or visit. Please avoid including private health details.</p>
        </div>
        <div className="review-rating-summary"><strong>✳</strong><span>Your words help shape thoughtful care.</span></div>
      </div>
      <div className="review-layout">
        <form className="review-form" onSubmit={submitReview}>
          <label>Name<input name="name" autoComplete="name" maxLength={60} required /></label>
          <div className="review-form-row">
            <label>City<input name="city" autoComplete="address-level2" maxLength={60} /></label>
            <label>Treatment<input name="treatment" maxLength={80} placeholder="e.g. Swedish massage" /></label>
          </div>
          <label>Rating<select value={rating} onChange={(event) => setRating(event.target.value)}>
            <option value="5">5 — Loved it</option>
            <option value="4">4 — Very good</option>
            <option value="3">3 — Good</option>
            <option value="2">2 — Could be better</option>
            <option value="1">1 — Not for me</option>
          </select></label>
          <label>Your review<textarea name="message" rows={5} minLength={10} maxLength={1000} required placeholder="What would you like others to know about your experience?" /></label>
          <button className="btn" type="submit">Save review <span aria-hidden="true">↗</span></button>
          <p className="review-storage-note">Reviews are saved only in this browser. They are not sent to the spa or visible to other visitors.</p>
          <p className="review-status" role="status" aria-live="polite">{status}</p>
        </form>
        <div className="review-list" aria-live="polite">
          <h3>{reviews.length ? "Saved on this device" : "Your saved reviews"}</h3>
          {reviews.length === 0 ? <p className="review-empty">No reviews saved here yet. Your review will appear in this list after you submit it.</p> : reviews.map((review) => <article className="review-card" key={review.id}>
            <div className="review-card-top"><strong>{review.name}</strong><span>{review.date}</span></div>
            <div className="review-stars" aria-label={`${review.rating} out of 5 stars`}>{"★".repeat(review.rating)}{"☆".repeat(5 - review.rating)}</div>
            {(review.city || review.treatment) && <p className="review-context">{[review.treatment, review.city].filter(Boolean).join(" · ")}</p>}
            <p>{review.message}</p>
          </article>)}
        </div>
      </div>
    </div>
  </section>;
}
