"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

const REVIEWS = [
  {
    id: 1,
    excerpt: "The room was clean, comfortable, and beautifully maintained, with stunning views and a relaxing atmosphere. The food was delicious, and every detail exceeded our expectations.",
    rating: 5,
    source: "Google Business Page",
    text: "We had an amazing honeymoon stay at this hotel. From the moment we arrived, the staff made us feel welcome and special. The room was clean, comfortable, and beautifully maintained, with stunning views and a relaxing atmosphere. The food was delicious, and every detail exceeded our expectations. The hospitality was exceptional, and the team went above and beyond to make our honeymoon memorable. We truly enjoyed every moment of our stay and would highly recommend this hotel to anyone looking for a perfect getaway. Thank you for making our honeymoon so wonderful!",
  },
  {
    id: 2,
    excerpt: "The food was very tasty, the service was excellent, and the staff were very friendly and helpful. The atmosphere was relaxing and perfect for a short getaway.",
    rating: 5,
    source: "Google Business Page",
    text: "My husband and I stayed at Brizo Paradiso for two nights and we had a wonderful experience. We really enjoyed our stay. The food was very tasty, the service was excellent, and the staff were very friendly and helpful. The atmosphere was relaxing and perfect for a short getaway. Thank you to the team for making our stay so enjoyable. We would definitely love to visit again.",
  },
  {
    id: 3,
    excerpt: "The place is very clean, everything is in pristine condition. The meals were very good with more original menus. The duplex-style room provides more space.",
    rating: 5,
    source: "Booking.com",
    text: "The availability and friendliness of the staff. They do everything to ensure the stay goes as smoothly as possible. The place is very clean, everything is in pristine condition. The meals were very good with more original menus. The duplex-style room provides more space. The hotel's atmosphere is very soothing.",
  },
];

// Existing ratings from the original component.
const RATINGS = [
  { source: "Google", value: "5.0", count: 104 },
  { source: "Tripadvisor", value: "5.0", count: 2 },
];

const AUTO_DELAY = 30000;
const DISPLAY_FONT = '"Brizo Hero Display", var(--font-display), Georgia, serif';

export default function Reviews() {
  const [index, setIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [manual, setManual] = useState(false);
  const review = REVIEWS[index];

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (hovered || focused || expanded || manual || motion.matches) return;

    const timer = window.setTimeout(() => {
      setIndex((current) => (current + 1) % REVIEWS.length);
    }, AUTO_DELAY);

    const onMotionChange = () => {
      if (motion.matches) window.clearTimeout(timer);
    };

    motion.addEventListener("change", onMotionChange);
    return () => {
      window.clearTimeout(timer);
      motion.removeEventListener("change", onMotionChange);
    };
  }, [index, hovered, focused, expanded, manual]);

  function selectReview(next: number) {
    setIndex((next + REVIEWS.length) % REVIEWS.length);
    setExpanded(false);
    setManual(true);
  }

  const buttonStyle =
    "inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-navy/20 text-navy transition-colors duration-200 hover:border-navy hover:bg-navy hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sea-deep";

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="relative overflow-hidden bg-white px-5 py-16 text-navy sm:px-10 md:py-24 lg:py-28"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setFocused(false);
        }
      }}
    >
      <div className="relative mx-auto max-w-6xl text-center">
        <h2
          id="reviews-heading"
          className="text-[12px] font-medium uppercase tracking-[0.24em] text-sea-deep sm:text-[16px]"
        >
          Words from our guests
        </h2>

        {/* One review at a time. No duplicated cards or horizontal track. */}
        <div className="brizo-section-content relative">
          <span
            aria-hidden="true"
            style={{ fontFamily: DISPLAY_FONT }}
            className="pointer-events-none absolute -left-2 -top-12 select-none text-[120px] leading-none text-[#D1D5D8] sm:-left-4 sm:-top-20 sm:text-[190px] lg:-left-8 lg:text-[220px]"
          >
            “
          </span>

          <div aria-live={manual ? "polite" : "off"} aria-atomic="true">
            <figure key={review.id} className="brizo-review-quote relative z-10 mx-auto max-w-[1040px] px-4 sm:px-14">
              <blockquote className="flex min-h-[260px] items-center justify-center sm:min-h-[245px] lg:min-h-[260px]">
                <p
                  style={{ fontFamily: DISPLAY_FONT }}
                  className="text-balance text-[clamp(34px,4.2vw,64px)] font-normal leading-[1.12] tracking-[-0.025em] text-navy"
                >
                  {review.excerpt}
                </p>
              </blockquote>

              <figcaption className="mt-8 sm:mt-10">
                <div
                  className="mb-3 flex justify-center gap-1.5 text-[#9CA3AF]"
                  aria-label={review.rating + " out of 5 stars"}
                >
                  {Array.from({ length: review.rating }, (_, star) => (
                    <Star key={star} size={22} fill="currentColor" aria-hidden="true" />
                  ))}
                </div>
                <p className="text-[20px] font-medium sm:text-[22px]">Hotel guest</p>
                <p className="mt-1 text-[16px] text-navy/65 sm:text-[18px]">{review.source}</p>
              </figcaption>

              <button
                type="button"
                aria-expanded={expanded}
                aria-controls="brizo-full-review"
                onClick={() => setExpanded((visible) => !visible)}
                className="mt-5 cursor-pointer text-[17px] sm:text-[18px] font-normal text-sea-deep transition-colors hover:text-navy focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sea-deep"
              >
                {expanded ? "Show less" : "Read full review"}
              </button>
              <div id="brizo-full-review" hidden={!expanded}>
                <p className="mx-auto mt-5 max-w-2xl text-[16px] leading-[1.8] text-navy/80">
                  {review.text}
                </p>
              </div>
            </figure>
          </div>

          <span
            aria-hidden="true"
            style={{ fontFamily: DISPLAY_FONT }}
            className="pointer-events-none absolute -bottom-16 -right-2 select-none text-[120px] leading-none text-[#D1D5D8] sm:-bottom-24 sm:-right-4 sm:text-[190px] lg:-right-8 lg:text-[220px]"
          >
            ”
          </span>
        </div>

        {/* Manual selection stops automatic rotation. */}
        <div className="relative z-10 mt-9 flex items-center justify-center gap-5 sm:mt-12">
          <button type="button" className={buttonStyle} onClick={() => selectReview(index - 1)} aria-label="Previous review">
            <ChevronLeft size={20} aria-hidden="true" />
          </button>

          <div className="flex items-center gap-1.5" aria-label="Choose a review">
            {REVIEWS.map((item, position) => (
              <button
                key={item.id}
                type="button"
                onClick={() => selectReview(position)}
                aria-label={"Review " + (position + 1)}
                aria-current={index === position ? "true" : undefined}
                className="flex size-9 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sea-deep"
              >
                <span className={"block h-2 rounded-full transition-[width,background-color] duration-200 " +
                  (index === position ? "w-6 bg-[#9CA3AF]" : "w-2 bg-navy/20")}
                />
              </button>
            ))}
          </div>

          <button type="button" className={buttonStyle} onClick={() => selectReview(index + 1)} aria-label="Next review">
            <ChevronRight size={20} aria-hidden="true" />
          </button>
        </div>

        {/* Original review statistics, in a compact footer rather than cards. */}
        <div className="mx-auto mt-12 flex max-w-4xl flex-col items-center justify-center gap-3 border-t border-navy/10 pt-7 text-center sm:mt-16 md:flex-row md:gap-10">
        {RATINGS.map((rating) => (
            <p
              key={rating.source}
             className="flex items-baseline justify-center gap-x-2 whitespace-nowrap text-[17px] text-navy/70 md:text-[22px]"
            >
              <span className="font-normal text-navy">
                {rating.source} {rating.value}/5
              </span>
              <span>· {rating.count} reviews</span>
            </p>
          ))}
        </div>
      </div>

      <style>{`
        .brizo-review-quote {
          animation: brizoReviewAppear 650ms ease-out both;
        }
        @keyframes brizoReviewAppear {
          from { opacity: 0; transform: translateY(6px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @media (prefers-reduced-motion: reduce) {
          .brizo-review-quote { animation: none; }
        }
      `}</style>
    </section>
  );
}
