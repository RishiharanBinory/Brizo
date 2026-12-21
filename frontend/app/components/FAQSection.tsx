
"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, X } from "lucide-react";
import Image from "next/image";

const FAQS = [
  {
    question:
      "Are there hotels near Sri Lanka's southern coast party places such as Dr. House and Shima Guni Beach Club?",
    answer:
      "Yes, there are many hotels within walking distance of these popular party locations. Brizo Paradiso Hotel is also within walking distance.",
  },
  {
    question:
      "What are the Sri Lankan southern coast beach areas for a family winter holiday?",
    answer:
      "Polhena Beach is a popular family-friendly beach situated within a local neighbourhood, away from busy tourist areas. The beach is also calm and shallow.",
  },
  {
    question:
      "What are the long-term stay hotels on Sri Lanka's southern coast?",
    answer:
      "Brizo Paradiso Hotel is one of the hotels in the area that offers long-term stay facilities. There are also villas and other hotels in the surrounding area.",
  },
  {
    question:
      "Is Wi-Fi good on Sri Lanka's southern coast?",
    answer:
      "Yes, almost all of Sri Lanka is covered by fibre-optic internet connections. Brizo Paradiso Hotel and its coworking space offer unlimited internet with speeds ranging from 10–90 Mbps, depending on the seating location.",
  },
  {
    question:
      "How can I travel to Sri Lanka's southern coast using public transport?",
    answer:
      "From the airport, you can take a bus to Colombo Central Bus Station (Pettah). From there, highway buses are available to Matara, which is close to Polhena Beach, Weligama Beach and Mirissa Beach.\n\nAlternatively, from outside the airport gate, you can take a tuk-tuk to the 18th Mile Post Junction (Airport Junction) and catch a passing highway bus to Makumbura Highway Bus Station. From there, you can take highway buses to Galle, Matara and many other southern coastal towns.\n\nThere are other travel options too. Feel free to",
    contactLink: true,
  },
  {
    question:
      "Which place is best to stay: Galle, Weligama, Mirissa or Polhena?",
    answer:
      "Galle: Staying inside Galle Fort offers the best experience. Outside Galle Fort is a local town.\n\nWeligama: Best for beachfront stays and surfing. It is a lively and popular tourist area.\n\nMirissa: A splendid beach destination with a popular tourist town and plenty of hotels.\n\nPolhena: Close to popular beach party locations, with a calmer local atmosphere and easy access to highway buses. It is more affordable than the previously mentioned towns and provides a good base for exploring Mirissa, Weligama and Galle.",
  },
  {
    question:
      "What are the popular beaches in Matara?",
    answer:
      "Polhena Beach and Madiha Beach.",
  },
  {
    question:
      "How can I travel to Sri Lanka's southern coast from Colombo?",
    answer:
      "There are several travel options, starting with the most affordable:\n\n1. Public bus from Colombo Central Bus Station (Pettah).\n\n2. Train from Colombo Fort Railway Station.\n\n3. Highway bus from Makumbura or Kadawatha Bus Station.\n\n4. PickMe or Uber taxi.\n\n5. Private or rented car (not recommended for first-time visitors to Sri Lanka).",
  },
  {
    question:
      "What are the popular towns on Sri Lanka's southern coast?",
    answer:
      "Galle, Hikkaduwa, Matara and Tangalle are popular southern coastal towns with bus stations and dedicated bus routes.",
  },
];


export default function FAQSection() {
  // The first question is expanded initially
  const [active, setActive] = useState<number | null>(0);

  function toggleFAQ(index: number) {
    setActive((previous) =>
      previous === index ? null : index
    );
  }

  return (
  <section
    id="faq"
    className="scroll-mt-24 bg-white px-5 pb-16 pt-4 md:px-10 md:pb-24 md:pt-6"
  >
   {/* Beach image divider */}
        <div className="mx-auto -mt-8 mb-10 max-w-7xl overflow-hidden rounded-[20px] md:mt-0 md:mb-14 md:rounded-[28px]">
        <Image
            src="/images/divider/brizo-shoreline-banner.webp"
            alt="BRIZO naturally written in the sand beside the ocean"
            width={2400}
            height={480}
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="block h-[180px] w-full object-cover object-[60%_center] sm:h-auto"
        />
        </div>
    <div className="mx-auto max-w-5xl">

     {/* Section heading */}
        <div className="mx-auto max-w-3xl text-center">
        <h2 className="font-display text-[38px] leading-[1.12] text-navy sm:text-[48px] md:text-[58px]">
            Things to know
            <br className="hidden sm:block" />
            {" "}before your stay.
        </h2>
        </div>

        {/* FAQ list */}
        <div className="mx-auto mt-12 max-w-4xl md:mt-20">

          {FAQS.map((faq, index) => {
            const isOpen = active === index;

            return (
              <div
                key={index}
                className="border-b border-navy/10 first:border-t"
              >

                {/* Question */}
                <h3>
                  <button
                    type="button"
                    id={`faq-question-${index}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${index}`}
                    onClick={() => toggleFAQ(index)}
                    className="group flex w-full items-center gap-4 py-6 text-left md:gap-8 md:py-8"
                  >

                    {/* Question number */}
                    <span className="shrink-0 text-[13px] font-medium tracking-[0.16em] text-navy/50 md:text-[15px]">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    {/* Question text */}
                    <span className="flex-1 text-[17px] font-semibold leading-relaxed text-navy md:text-[20px]">
                      {faq.question}
                    </span>

                    {/* Expand and close button */}
                    <span
                      aria-hidden="true"
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-all duration-300 md:h-12 md:w-12 ${
                        isOpen
                          ? "bg-navy text-white"
                          : "bg-sand text-navy group-hover:bg-navy group-hover:text-white"
                      }`}
                    >
                      {isOpen ? (
                        <X size={20} strokeWidth={1.7} />
                      ) : (
                        <Plus size={20} strokeWidth={1.7} />
                      )}
                    </span>
                  </button>
                </h3>

                {/* Animated answer */}
                <div
                  id={`faq-answer-${index}`}
                  role="region"
                  aria-labelledby={`faq-question-${index}`}
                >
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{
                          height: 0,
                          opacity: 0,
                        }}
                        animate={{
                          height: "auto",
                          opacity: 1,
                        }}
                        exit={{
                          height: 0,
                          opacity: 0,
                        }}
                        transition={{
                          duration: 0.3,
                          ease: "easeInOut",
                        }}
                        className="overflow-hidden"
                      >
                       <p className="max-w-3xl whitespace-pre-line pb-7 pl-10 pr-3 text-[15px] leading-[1.8] text-navy/70 md:pb-9 md:pl-14 md:pr-16 md:text-[17px]">
                        {faq.answer}

                        {faq.contactLink && (
                            <>
                            {" "}
                            <Link
                                href="/contact"
                                className="font-semibold text-navy underline underline-offset-4 transition-opacity hover:opacity-70"
                            >
                                contact us
                            </Link>
                            {" "}for free travel guidance.
                            </>
                        )}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
