"use client";

import { useEffect } from "react";

const SELECTORS: [string, number][] = [
  // Booking section
  [".brizo-home section[aria-label='Find Brizo Paradiso on these booking sites'] > p", 0],
  [".brizo-home .booking-strip", 100],

  // About section
  ["#about > div:first-of-type > :is(h2, p):first-child", 0],
  ["#about > div:first-of-type > p:nth-child(2)", 100],
  ["#about > div:nth-of-type(2)", 180],
  ["#about > div:nth-of-type(3)", 240],

  // Rooms
  ["#rooms > div > div:first-child", 0],
  ["#rooms > div > div:nth-child(2)", 120],

  // Amenities
  ["#amenities > div:first-of-type", 0],
  ["#amenities > div:nth-of-type(2)", 120],

  // Beaches heading
  ["#beaches h2", 0],

  // Nearby map
  ["#nearby .nearby-wrap", 100],

  // Reviews
  ["#reviews h2", 0],
  ["#reviews > div > div", 100],

  // FAQ section
  ["#faq > div:first-of-type", 0],
  ["#faq > div:nth-of-type(2) > div:first-child", 0],
  ["#faq > div:nth-of-type(2) > div:nth-child(2)", 120],

  // Contact section
  ["#contact-preview > div", 0],
];

export default function ScrollReveal() {
  useEffect(() => {
    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const elements = new Set<HTMLElement>();

    SELECTORS.forEach(([selector, delay]) => {
      document.querySelectorAll<HTMLElement>(selector).forEach((element) => {
        if (elements.has(element)) return;

        elements.add(element);

        element.setAttribute("data-scroll-reveal", "hidden");

        element.style.setProperty(
          "--reveal-delay",
          `${delay}ms`
        );
      });
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const element = entry.target as HTMLElement;

          element.setAttribute(
            "data-scroll-reveal",
            "visible"
          );

          // Stop observing after the first reveal
          observer.unobserve(element);
        });
      },
      {
        threshold: 0.01,
        rootMargin: "0px 0px -8% 0px",
      }
    );

    elements.forEach((element) => {
      observer.observe(element);
    });

    // Ensure keyboard-focused content is also revealed.
    const handleFocus = (event: FocusEvent) => {
      if (!(event.target instanceof HTMLElement)) return;

      let element: HTMLElement | null = event.target;

      while (element) {
        if (elements.has(element)) {
          element.setAttribute(
            "data-scroll-reveal",
            "visible"
          );

          observer.unobserve(element);
        }

        element = element.parentElement;
      }
    };

    document.addEventListener("focusin", handleFocus);

    return () => {
      observer.disconnect();

      document.removeEventListener(
        "focusin",
        handleFocus
      );

      elements.forEach((element) => {
        element.removeAttribute("data-scroll-reveal");
        element.style.removeProperty("--reveal-delay");
      });
    };
  }, []);

  return null;
}