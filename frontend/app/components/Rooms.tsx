"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AirVent, ArrowRight, ChevronDown, Trees, Waves, Wifi } from "lucide-react";
import { SnorkelMask } from "./Doodles";
import { BOOKING_URL } from "./booking";

const ROOMS = [
  { name: "Olive Suite", price: 90, sleeps: 2, img: "/images/rooms/room-01.webp", pos: "20% 50%", description: "A quiet garden-level suite with whitewashed walls, olive-wood details and a shaded reading nook." },
  { name: "Almond Suite", price: 110, sleeps: 2, img: "/images/rooms/room-02.webp", pos: "70% 50%", description: "Soft linen and arched windows that open onto the almond tree courtyard, a calm base for beach days." },
  { name: "Trullo Suite", price: 120, sleeps: 2, img: "/images/rooms/room-03.webp", pos: "85% 40%", description: "A vaulted stone ceiling keeps it cool through the afternoon, with a deep tub for after the sea." },
  { name: "Villa Mandorla", price: 180, sleeps: 4, img: "/images/rooms/room-4.webp", pos: "40% 60%", description: "Two bedrooms around a private patio, made for families who want space and their own morning coffee spot." },
  { name: "Villa Carrubo", price: 200, sleeps: 4, img: "/images/rooms/room-5.webp", pos: "50% 50%", description: "A spacious villa with natural light, garden views and thoughtful details for a relaxed island stay." },
];

type Room = (typeof ROOMS)[number];

const FEATURES = [
  { Icon: Wifi, label: "Wi-Fi" },
  { Icon: AirVent, label: "A/C" },
  { Icon: Trees, label: "Private terrace" },
  { Icon: Waves, label: "Pool access" },
];

// Image + details of one room. Used in the dropdown (mobile) and the side card (desktop).
function RoomDetails({ room }: { room: Room }) {
  return (
    <>
      <div className="relative aspect-[4/3] overflow-hidden sm:aspect-[16/10]">
        <AnimatePresence initial={false} mode="popLayout">
          <motion.img
            key={room.name}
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

      <div className="p-5 md:p-8">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
          <h3 className="font-display text-[28px] leading-tight md:text-[38px]">{room.name}</h3>
          <p className="text-[14px] tabular-nums text-navy/70">
            <span className="font-semibold text-navy">USD {room.price}</span> / night · Sleeps {room.sleeps}
          </p>
        </div>
        <p className="mt-3 max-w-[52ch] text-[16px] leading-[1.65] text-navy/75">{room.description}</p>

        <div className="mt-6 flex flex-col gap-6 border-t border-navy/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <ul className="grid grid-cols-4 gap-4 sm:gap-6">
            {FEATURES.map(({ Icon, label }) => (
              <li key={label} className="flex flex-col items-center gap-1.5 text-center sm:items-start sm:text-left">
                <Icon size={20} strokeWidth={1.6} className="text-navy" />
                <span className="whitespace-nowrap text-[12px] text-navy/70">{label}</span>
              </li>
            ))}
          </ul>
          <a
            href={BOOKING_URL === "#rooms" ? "#contact" : BOOKING_URL}
            className="whitespace-nowrap rounded-full bg-navy px-6 py-3 text-center text-[14px] font-semibold text-white transition-colors hover:bg-navy-deep"
          >
            View Room Details
          </a>
        </div>
      </div>
    </>
  );
}

export default function Rooms() {
  // Desktop: the room shown in the side card (always one selected).
  const [selected, setSelected] = useState(ROOMS[ROOMS.length - 1].name);
  // Mobile: the room whose dropdown is open (none at first, tap again to close).
  const [open, setOpen] = useState<string | null>(null);

  const room = ROOMS.find((r) => r.name === selected) ?? ROOMS[ROOMS.length - 1];

  function handleClick(name: string) {
    setSelected(name);
    setOpen(open === name ? null : name);
  }

  return (
    <section id="rooms" className="relative bg-sand px-5 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="relative flex items-end justify-between gap-6">
          <h2 className="font-display text-[38px] leading-[1.08] md:text-[56px]">
            Our aesthetically
            <br className="hidden sm:block" /> designed rooms
          </h2>
          <SnorkelMask className="hidden h-20 w-24 shrink-0 -rotate-6 text-navy sm:block md:h-24 md:w-28" />
        </div>

        <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-14">
          {/* Room list: rows with a dropdown on mobile */}
          <ul className="lg:col-span-5">
            {ROOMS.map((r) => {
              const isOpen = open === r.name; // mobile
              const isSelected = selected === r.name; // desktop
              return (
                <li key={r.name} className="border-b border-navy/12 first:border-t">
                  <button
                    onClick={() => handleClick(r.name)}
                    aria-expanded={isOpen}
                    aria-pressed={isSelected}
                    className={`flex w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-navy ${
                      isOpen ? "text-navy" : "text-navy/55"
                    } ${isSelected ? "lg:text-navy" : "lg:text-navy/55"}`}
                  >
                    <span className="min-w-0">
                      <span className="block font-display text-[26px] leading-tight md:text-[30px]">{r.name}</span>
                      <span className="mt-1 block text-[13px] text-navy/60">Sleeps {r.sleeps}</span>
                    </span>
                    <span className="flex shrink-0 items-center gap-3">
                      <span className="whitespace-nowrap text-[14px] font-semibold tabular-nums">
                        USD {r.price} <span className="font-normal text-navy/60">/ night</span>
                      </span>
                      {/* Mobile: chevron that flips when open */}
                      <ChevronDown
                        size={18}
                        className={`transition-transform duration-300 lg:hidden ${isOpen ? "rotate-180" : ""}`}
                      />
                      {/* Desktop: arrow on the selected room */}
                      <ArrowRight
                        size={16}
                        className={`hidden transition duration-200 lg:block ${
                          isSelected ? "translate-x-0 opacity-100" : "-translate-x-1 opacity-0"
                        }`}
                      />
                    </span>
                  </button>

                  {/* Mobile dropdown */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="panel"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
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

          {/* Desktop side card */}
          <article className="hidden overflow-hidden rounded-[28px] bg-paper shadow-[0_24px_60px_-30px_rgba(19,40,74,0.35)] ring-1 ring-navy/8 lg:col-span-7 lg:block">
            <RoomDetails room={room} />
          </article>
        </div>
      </div>
    </section>
  );
}