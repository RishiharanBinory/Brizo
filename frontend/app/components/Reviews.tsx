"use client";

import { useState } from "react";
import Image from "next/image";
import { Star, UserRound } from "lucide-react";
import BookingStrip from "./BookingStrip";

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

/* Mobile gallery — three staggered images */
const MOBILE_PHOTOS = [
  "review-02.webp",
  "review-07.webp",
  "review-06.webp",
];

/* Tablet and desktop gallery */
const PHOTO_COLUMNS = [
  {
    className:
      "hidden lg:col-start-1 lg:row-start-1 lg:row-span-2 lg:flex lg:pt-8",
    aspect: "aspect-[4/5]",
    images: ["review-01.webp", "review-02.webp"],
  },
  {
    className:
      "hidden md:flex lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:pt-3",
    aspect: "aspect-[8/5]",
    images: ["review-03.webp", "review-04.webp", "review-05.webp"],
  },
  {
    className:
      "hidden md:flex lg:col-start-3 lg:row-start-1",
    aspect: "aspect-[4/5]",
    images: ["review-06.webp"],
  },
  {
    className:
      "hidden md:flex lg:col-start-4 lg:row-start-1",
    aspect: "aspect-[4/5]",
    images: ["review-07.webp"],
  },
  {
    className:
      "hidden md:flex lg:col-start-5 lg:row-start-1 lg:row-span-2 lg:pt-3",
    aspect: "aspect-[8/5]",
    images: ["review-08.webp", "review-09.webp", "review-10.webp"],
  },
  {
    className:
      "hidden lg:col-start-6 lg:row-start-1 lg:row-span-2 lg:flex lg:pt-8",
    aspect: "aspect-[4/5]",
    images: ["review-11.webp", "review-12.webp"],
  },
];

const IMAGE_POSITIONS: Record<string, string> = {
  "review-01.webp": "50% 50%",
  "review-02.webp": "50% 50%",
  "review-03.webp": "50% 65%",
  "review-04.webp": "50% 50%",
  "review-05.webp": "50% 20%",
  "review-06.webp": "50% 15%",
  "review-07.webp": "50% 85%",
  "review-08.webp": "50% 50%",
  "review-09.webp": "50% 50%",
  "review-10.webp": "50% 50%",
  "review-11.webp": "35% 50%",
  "review-12.webp": "25% 50%",
};

function GuestReview({
  review,
}: {
  review: (typeof REVIEWS)[number];
}) {
  const [expanded, setExpanded] = useState(false);

  const preview = review.text
    .split(/(?<=[.!?])\s+/)
    .slice(0, 2)
    .join(" ");

  const hasMore = preview !== review.text;

  return (
    <article className="flex h-full min-w-0 flex-col text-left">
      {/* Gold rating stars */}
      <div
        className="flex items-center gap-1 text-[#d99b22]"
        role="img"
        aria-label={`${review.rating} out of 5 stars`}
      >
        {Array.from({ length: 5 }, (_, star) => (
          <Star
            key={star}
            size={19}
            strokeWidth={1.5}
            fill={star < review.rating ? "currentColor" : "none"}
            aria-hidden="true"
          />
        ))}
      </div>

      {/* Original review */}
      <p className="mt-4 flex-1 text-navy">
        <span id={`review-text-${review.id}`}>
          {expanded ? review.text : preview}
        </span>

        {hasMore && (
          <>
            {" "}
            <button
              type="button"
              onClick={() => setExpanded((previous) => !previous)}
              aria-expanded={expanded}
              aria-controls={`review-text-${review.id}`}
              className="inline cursor-pointer text-sea-deep hover:text-navy
                focus-visible:outline-2 focus-visible:outline-offset-4
                focus-visible:outline-sea-deep"
              style={{ font: "inherit" }}
            >
              {expanded ? "Read less" : "Read more"}
            </button>
          </>
        )}
      </p>

      {/* Guest information */}
      <div className="mt-5 flex items-center gap-3">
        <span
          aria-hidden="true"
          className="flex size-10 shrink-0 items-center justify-center
            rounded-full bg-[#edf6f6] text-navy"
        >
          <UserRound size={20} strokeWidth={1.5} />
        </span>

        <div className="min-w-0">
          <span className="block text-[16px] text-navy">
            Hotel guest
          </span>

          <span className="block text-[13px] text-navy/65">
            {review.source}
          </span>
        </div>
      </div>
    </article>
  );
}

export default function Reviews() {
  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="relative overflow-hidden bg-white text-navy"
    >
      <div className="mx-auto max-w-6xl">

        {/* Responsive image gallery */}
        <div
          className="grid grid-cols-3 items-start gap-3
            md:grid-cols-4
            lg:grid-cols-[0.85fr_1fr_1.25fr_1.25fr_1fr_0.85fr]
            lg:grid-rows-[auto_1fr] lg:gap-4"
        >

          {/* Mobile — three staggered images */}
          <div
            className="col-span-3 grid grid-cols-3 items-start gap-2 md:hidden"
            aria-hidden="true"
          >
            {MOBILE_PHOTOS.map((filename, index) => (
              <div
                key={filename}
                className={`relative overflow-hidden rounded-[16px]
                  bg-[#edf3f2]
                  ${
                    index === 1
                      ? "aspect-[2/3]"
                      : "mt-5 aspect-[3/4]"
                  }`}
              >
                <Image
                    src={`/images/reviews/${filename}`}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 20vw, (min-width: 640px) 25vw, 50vw"
                    className="object-cover"
                    style={{
                      objectPosition: IMAGE_POSITIONS[filename] || "50% 50%",
                    }}
                  />
              </div>
            ))}
          </div>

          {/* Tablet and desktop — original gallery */}
          {PHOTO_COLUMNS.map((column, index) => (
            <div
              key={index}
              className={`min-w-0 flex-col gap-3 lg:gap-4 ${column.className}`}
              aria-hidden="true"
            >
              {column.images.map((filename) => (
                <div
                  key={filename}
                  className={`relative w-full overflow-hidden rounded-[20px]
                    bg-[#edf3f2] ${column.aspect}`}
                >
                  <Image
                    src={`/images/reviews/${filename}`}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 20vw, 25vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          ))}

          {/* Section heading */}
          <header
            className="col-span-3 px-1 pt-4 text-center
              md:col-span-4 lg:col-span-2
              lg:col-start-3 lg:row-start-2 lg:pt-3"
          >
            <h2
              id="reviews-heading"
              className="text-balance text-navy"
            >
              Words from our guests
            </h2>
          </header>
        </div>

        {/* Guest reviews */}
        <div
          className="brizo-section-content grid grid-cols-1 items-stretch
            gap-7 md:grid-cols-3 md:gap-0 md:divide-x md:divide-navy/10"
        >
          {REVIEWS.map((review) => (
            <div
              key={review.id}
              className="flex min-w-0 flex-col border-b border-navy/10
                pb-7 last:border-b-0 last:pb-0 md:border-b-0
                md:px-5 md:pb-0 md:first:pl-0 md:last:pr-0 lg:px-8"
            >
              <GuestReview review={review} />
            </div>
          ))}
        </div>

        {/* Booking and review platforms */}
        <BookingStrip />

      </div>
    </section>
  );
}