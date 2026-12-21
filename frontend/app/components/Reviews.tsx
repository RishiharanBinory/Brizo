
"use client";

import { Star, Quote } from "lucide-react";

const REVIEWS = [
  {
    id: 1,
    rating: 5,
    source: "Google Business Page",
    text: "We had an amazing honeymoon stay at this hotel. From the moment we arrived, the staff made us feel welcome and special. The room was clean, comfortable, and beautifully maintained, with stunning views and a relaxing atmosphere. The food was delicious, and every detail exceeded our expectations. The hospitality was exceptional, and the team went above and beyond to make our honeymoon memorable. We truly enjoyed every moment of our stay and would highly recommend this hotel to anyone looking for a perfect getaway. Thank you for making our honeymoon so wonderful!",
  },
  {
    id: 2,
    rating: 5,
    source: "Google Business Page",
    text: "My husband and I stayed at Brizo Paradiso for two nights and we had a wonderful experience. We really enjoyed our stay. The food was very tasty, the service was excellent, and the staff were very friendly and helpful. The atmosphere was relaxing and perfect for a short getaway. Thank you to the team for making our stay so enjoyable. We would definitely love to visit again.",
  },
  {
    id: 3,
    rating: 5,
    source: "Booking.com",
    text: "The availability and friendliness of the staff. They do everything to ensure the stay goes as smoothly as possible. The place is very clean, everything is in pristine condition. The meals were very good with more original menus. The duplex-style room provides more space. The hotel's atmosphere is very soothing.",
  },
];

// Actual hotel review statistics
const RATINGS = [
  {
    value: "5.0",
    label: "Google Rating",
  },
  {
    value: "104",
    label: "Google Reviews",
  },
  {
    value: "5.0",
    label: "Tripadvisor Rating",
  },
  {
    value: "2",
    label: "Tripadvisor Reviews",
  },
];

type Review = (typeof REVIEWS)[number];

// Individual review card
function ReviewCard({ review }: { review: Review }) {
  return (
    <article className="flex w-[min(85vw,460px)] shrink-0 flex-col rounded-[24px] border border-navy/10 bg-white p-6 md:p-8">

      {/* Quotation mark and rating stars */}
      <div className="flex items-center justify-between gap-4">

        <Quote
          size={30}
          strokeWidth={1.5}
          className="rotate-180 text-[#B59A65]"
        />

        <div
          className="flex items-center gap-1.5"
          aria-label={`${review.rating} out of 5 stars`}
        >
          {Array.from({ length: review.rating }).map(
            (_, index) => (
              <Star
                key={index}
                size={17}
                fill="#B59A65"
                stroke="#B59A65"
                aria-hidden="true"
              />
            )
          )}
        </div>

      </div>

      {/* Review content */}
      <p className="mt-6 flex-1 text-[15px] leading-[1.85] text-navy/80 md:text-[16px]">
        {review.text}
      </p>

      {/* Reviewer and review source */}
      <div className="mt-7 border-t border-navy/10 pt-5">

        <p className="text-[16px] font-semibold text-navy">
          Hotel Guest
        </p>

        <p className="mt-1 text-[14px] font-medium text-[#0E5D62]">
          {review.source}
        </p>

      </div>

    </article>
  );
}

// Main reviews section
export default function Reviews() {
  return (
    <section
        id="reviews"
        className="overflow-hidden bg-white pt-8 pb-16 md:pt-10 md:pb-24"
        >

      {/* Section heading */}
      <div className="mx-auto max-w-4xl px-5 text-center md:px-10">

        <h2 className="font-display text-[42px] leading-[1.08] text-navy sm:text-[56px] md:text-[68px]">
          What our guests
          <br className="hidden sm:block" />
          {" "}say about us.
        </h2>

        <p className="mx-auto mt-5 max-w-2xl text-[16px] leading-relaxed text-navy/65 md:text-[18px]">
          Discover the experiences shared by guests
          who have stayed at Brizo Paradiso Hotel.
        </p>

      </div>

      {/* Continuous sliding review cards */}
      <div
        className="review-viewport relative mx-auto mt-12 max-w-[1440px] overflow-hidden md:mt-16"
        tabIndex={0}
        aria-label="Guest reviews. Focus to pause movement."
      >

        <div className="review-track flex w-max">

          {/* Original three review cards */}
          <div className="review-group flex shrink-0 items-stretch gap-6 pr-6">

            {REVIEWS.map((review) => (
              <ReviewCard
                key={review.id}
                review={review}
              />
            ))}

          </div>

          {/* Duplicate cards for seamless sliding */}
          <div
            aria-hidden="true"
            className="review-duplicate flex shrink-0 items-stretch gap-6 pr-6"
          >

            {REVIEWS.map((review) => (
              <ReviewCard
                key={`duplicate-${review.id}`}
                review={review}
              />
            ))}

          </div>

        </div>

        {/* Left side fade */}
        <div className="review-fade pointer-events-none absolute inset-y-0 left-0 hidden w-16 bg-gradient-to-r from-white to-transparent md:block" />

        {/* Right side fade */}
        <div className="review-fade pointer-events-none absolute inset-y-0 right-0 hidden w-16 bg-gradient-to-l from-white to-transparent md:block" />

      </div>

      {/* Hotel rating summary */}
      <div className="mx-auto mt-14 max-w-5xl px-5 md:mt-20 md:px-10">

        <div className="grid grid-cols-2 gap-y-10 md:grid-cols-4">

          {RATINGS.map((rating, index) => (
            <div
              key={rating.label}
              className={`px-3 text-center ${
                index % 2 !== 0
                  ? "border-l border-navy/10"
                  : index !== 0
                    ? "md:border-l md:border-navy/10"
                    : ""
              }`}
            >

              {/* Rating value */}
              <p className="text-[46px] font-semibold leading-none text-navy md:text-[60px]">
                {rating.value}
              </p>

              {/* Rating label */}
              <p className="mt-4 text-[11px] font-medium uppercase tracking-[0.12em] text-navy/60 md:text-[13px]">
                {rating.label}
              </p>

            </div>
          ))}

        </div>

        {/* Combined rating caption */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">

          {/* Five gold stars */}
          <div className="flex gap-1.5">
            {Array.from({ length: 5 }).map((_, index) => (
              <Star
                key={index}
                size={18}
                fill="#B59A65"
                stroke="#B59A65"
                aria-hidden="true"
              />
            ))}
          </div>

          <p className="text-center text-[14px] text-navy/65 md:text-[16px]">
            Rated 5.0 on Google and Tripadvisor,
            with 106 reviews across both platforms.
          </p>

        </div>

      </div>

      {/* Sliding animation */}
      <style jsx>{`
        .review-track {
          animation: slideReviews 45s linear infinite;
        }

        .review-viewport:hover .review-track,
        .review-viewport:focus-within .review-track {
          animation-play-state: paused;
        }

        @keyframes slideReviews {
          from {
            transform: translateX(0);
          }

          to {
            transform: translateX(-50%);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .review-track {
            animation: none;
          }

          .review-viewport {
            overflow-x: auto;
          }

          .review-duplicate,
          .review-fade {
            display: none;
          }
        }
      `}</style>

    </section>
  );
}
