
"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ChevronDown,
  UserRound,
} from "lucide-react";

import { SnorkelMask } from "./Doodles";
import { BOOKING_URL } from "./booking";

// Room information
const ROOMS = [
  {
    id: 1,
    name: "Duplex Black Room",
    price: 20000,
    sleeps: 2,
    img: "/images/rooms/room-01.webp",
    pos: "20% 50%",
    description:
      "Black themed two floor room with one double bed, attached bathroom, balcony and swimming pool view. Suitable for solo, double or couple travelers.",
  },
  {
    id: 2,
    name: "Captain Suite Family Room",
    price: 40000,
    sleeps: 4,
    img: "/images/rooms/room-02.webp",
    pos: "70% 50%",
    description:
      "Spacious family suite featuring two double beds, private bathroom, air conditioning, and comfortable accommodation for up to four adults.",
  },
  {
    id: 3,
    name: "Duplex Twin Room",
    price: 16000,
    sleeps: 2,
    img: "/images/rooms/room-03.webp",
    pos: "85% 40%",
    description:
      "Two floor room with two single beds, attached bathroom, balcony and swimming pool view. Suitable for solo travellers or two people.",
  },
  {
    id: 4,
    name: "Courtyard Room",
    price: 30000,
    sleeps: 2,
    img: "/images/rooms/room-04.webp",
    pos: "40% 60%",
    description:
      "Spacious ground floor room with attached bathroom and a private courtyard garden. Suitable for solo, double or couple travellers.",
  },
  {
    id: 5,
    name: "Budget Twin Room (Non AC)",
    price: 10000,
    sleeps: 2,
    img: "/images/rooms/room-05.webp",
    pos: "50% 50%",
    description:
      "Room with two single beds, attached bathroom and balcony. Air conditioning is not included in this room. Suitable for solo travellers or two people who enjoy the natural tropical breeze.",
  },
  {
    id: 6,
    name: "Duplex Blue Room",
    price: 20000,
    sleeps: 2,
    img: "/images/rooms/room-06.webp",
    pos: "40% 60%",
    description:
      "Blue themed two floor room with one double bed, attached bathroom, balcony and swimming pool view. Suitable for solo, double or couple travelers.",
  },
  {
    id: 7,
    name: "Budget Connecting Room (Non AC)",
    price: 20000,
    sleeps: 4,
    img: "/images/rooms/room-07.webp",
    pos: "40% 60%",
    description:
      "Two double rooms interconnected with a door lockable from both sides. Each rooms has an attached toilet. Cool air conditioning is not included in these rooms. Suitable for group or family travellers that enjoy the natural tropical breeze..",
  },
];

type Room = (typeof ROOMS)[number];

const PRICING_PERIOD = "(October 2026 – January 2027)";

// Individual room details
function RoomDetails({ room }: { room: Room }) {
  return (
    <>
      {/* Room image */}
      <div className="relative aspect-[4/3] overflow-hidden sm:aspect-[16/10]">
        <AnimatePresence initial={false} mode="popLayout">
          <motion.img
            key={room.id}
            src={room.img}
            alt={`${room.name} interior`}
            className="absolute inset-0 h-full w-full object-cover"
            style={{ objectPosition: room.pos }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          />
        </AnimatePresence>
      </div>

      {/* Room details */}
      <div className="p-5 md:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">

          {/* Room name */}
          <h3 className="font-display text-[28px] leading-tight md:text-[38px]">
            {room.name}
          </h3>

          {/* Guest capacity */}
          <div
            className="flex items-center gap-2 text-navy"
            aria-label={`Capacity: ${room.sleeps} guests`}
          >
            <UserRound
              size={22}
              strokeWidth={1.6}
            />

            <span className="text-[16px] font-medium">
              {room.sleeps}
            </span>
          </div>
        </div>

        {/* Room description */}
        <p className="mt-3 max-w-[52ch] text-[16px] leading-[1.65] text-navy/75">
          {room.description}
        </p>

        {/* Room price and booking */}
        <div className="mt-6 flex flex-col gap-5 border-t border-navy/10 pt-6 sm:flex-row sm:items-center sm:justify-between">

          {/* Price and pricing period */}
          <div>
            <p className="text-navy">
              <span className="text-[24px] font-semibold tabular-nums">
                LKR {room.price.toLocaleString("en-LK")}
              </span>

              <span className="ml-1 text-[14px] font-normal text-navy/60">
                / night
              </span>
            </p>

            <p className="mt-1 text-[13px] italic text-navy/60">
              {PRICING_PERIOD}
            </p>
          </div>

          {/* Booking button */}
          <a
            href={
              BOOKING_URL === "#rooms"
                ? "#contact"
                : BOOKING_URL
            }
            className="whitespace-nowrap rounded-full bg-navy px-6 py-3 text-center text-[14px] font-semibold text-white transition-colors hover:bg-navy-deep"
          >
            View Room Details
          </a>
        </div>
      </div>
    </>
  );
}

// Main Rooms section
export default function Rooms() {

  // Selected room on desktop
  const [selected, setSelected] = useState<number>(
    ROOMS[ROOMS.length - 1].id
  );

  // Open dropdown on mobile
  const [open, setOpen] = useState<number | null>(null);

  const room =
    ROOMS.find((r) => r.id === selected) ??
    ROOMS[ROOMS.length - 1];

  // Handle room selection
  function handleClick(id: number) {
    setSelected(id);

    setOpen((previous) =>
      previous === id ? null : id
    );
  }

  return (
    <section
      id="rooms"
      className="relative bg-sand px-5 py-20 md:px-10 md:py-28"
    >
      <div className="mx-auto max-w-6xl">

        {/* Section heading */}
        <div className="relative flex items-end justify-between gap-6">
          <h2 className="font-display text-[38px] leading-[1.08] md:text-[56px]">
            Our aesthetically
            <br className="hidden sm:block" /> designed rooms
          </h2>

          <SnorkelMask className="hidden h-20 w-24 shrink-0 -rotate-6 text-navy sm:block md:h-24 md:w-28" />
        </div>

        {/* Rooms layout */}
        <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-14">

          {/* Left-side room list */}
          <ul className="lg:col-span-5">
            {ROOMS.map((r) => {
              const isOpen = open === r.id;
              const isSelected = selected === r.id;

              return (
                <li
                  key={r.id}
                  className="border-b border-navy/12 first:border-t"
                >
                  <button
                    type="button"
                    onClick={() => handleClick(r.id)}
                    aria-expanded={isOpen}
                    aria-pressed={isSelected}
                    className={`flex w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-navy ${
                      isOpen
                        ? "text-navy"
                        : "text-navy/55"
                    } ${
                      isSelected
                        ? "lg:text-navy"
                        : "lg:text-navy/55"
                    }`}
                  >

                    {/* Room name and capacity */}
                    <span className="min-w-0">
                      <span className="block font-display text-[26px] leading-tight md:text-[30px]">
                        {r.name}
                      </span>

                      <span
                        className="mt-2 flex items-center gap-1.5 text-[14px] text-navy/60"
                        aria-label={`Capacity: ${r.sleeps} guests`}
                      >
                        <UserRound
                          size={16}
                          strokeWidth={1.6}
                        />

                        {r.sleeps}
                      </span>
                    </span>

                    {/* Price and arrows */}
                    <span className="flex shrink-0 items-center gap-3">
                      <span className="whitespace-nowrap text-[14px] font-semibold tabular-nums">
                        LKR {r.price.toLocaleString("en-LK")}{" "}

                        <span className="font-normal text-navy/60">
                          / night
                        </span>
                      </span>

                      {/* Mobile dropdown arrow */}
                      <ChevronDown
                        size={18}
                        className={`transition-transform duration-300 lg:hidden ${
                          isOpen
                            ? "rotate-180"
                            : ""
                        }`}
                      />

                      {/* Desktop selection arrow */}
                      <ArrowRight
                        size={16}
                        className={`hidden transition duration-200 lg:block ${
                          isSelected
                            ? "translate-x-0 opacity-100"
                            : "-translate-x-1 opacity-0"
                        }`}
                      />
                    </span>
                  </button>

                  {/* Mobile room dropdown */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key={`panel-${r.id}`}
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
                        className="overflow-hidden lg:hidden"
                      >
                        <div className="mb-5 overflow-hidden rounded-[24px] bg-paper shadow-[0_24px_60px_-30px_rgba(19,40,74,0.35)] ring-1 ring-navy/8">
                          <RoomDetails room={r} />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>

          {/* Desktop room preview */}
          <article className="hidden overflow-hidden rounded-[28px] bg-paper shadow-[0_24px_60px_-30px_rgba(19,40,74,0.35)] ring-1 ring-navy/8 lg:col-span-7 lg:block">
            <RoomDetails room={room} />
          </article>
        </div>
      </div>
    </section>
  );
}
