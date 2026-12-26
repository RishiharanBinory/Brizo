"use client";

import { useEffect, useRef, useState } from "react";
import { motion, MotionConfig } from "framer-motion";
import type { Marker } from "leaflet";
import "leaflet/dist/leaflet.css";

const CATEGORIES = {
  beach: { color: "#1aa3a6", label: "Beach & water" },
  wild: { color: "#2a6fb5", label: "Wildlife" },
  cult: { color: "#c4664a", label: "Culture & views" },
  food: { color: "#c98a17", label: "Food & nights" },
  home: { color: "#d9573f", label: "Your hotel" },
};

type Place = {
  name: string;
  category: keyof typeof CATEGORIES;
  position: [number, number]; // [latitude, longitude]
  icon: string;
  distance: string;
  text: string;
  photo?: string; // file inside /public
};

// Most positions are approximate: check each pin on Google Maps before going live.
const PLACES: Place[] = [
  { name: "Brizo Paradiso", category: "home", position: [5.9385, 80.5185], icon: "palm", distance: "You are here", text: "Your starting point in Polhena, Matara.", photo: "/images/experience/experience-centre.webp" },
  { name: "Madiha Beach", category: "beach", position: [5.9361, 80.5146], icon: "shell", distance: "300 m", text: "A quiet beach just a short walk away.", photo: "/images/beaches/beach-04.webp" },
  { name: "Polhena Beach", category: "beach", position: [5.9366, 80.5232], icon: "turtle", distance: "600 m", text: "Calm reef beach, good for snorkelling and turtles.", photo: "/images/beaches/beach-02.webp" },
  { name: "Party Place", category: "food", position: [5.9428, 80.5215], icon: "glass", distance: "1 km", text: "Evening drinks and music close to the hotel.", photo: "/images/experience/experience-01.webp" },
  { name: "The Doctor's House", category: "food", position: [5.9368, 80.5105], icon: "moon", distance: "Nearby", text: "A popular spot to eat and unwind in a leafy setting.", photo: "/images/experience/experience-03.webp" },
  { name: "Matara", category: "cult", position: [5.945, 80.548], icon: "temple", distance: "≈ 3 km", text: "The island temple and the old town.", photo: "/images/experience/experience-07.webp" },
  { name: "Dondra Head", category: "cult", position: [5.9206, 80.5917], icon: "light", distance: "≈ 6 km", text: "Lighthouse at the southern tip of Sri Lanka." },
  { name: "Mirissa Beach", category: "beach", position: [5.9455, 80.459], icon: "sun", distance: "≈ 9 km", text: "Wide golden beach and sunset spot.", photo: "/images/beaches/beach-03.webp" },
  { name: "Whale Watching", category: "wild", position: [5.9465, 80.452], icon: "whale", distance: "≈ 9 km", text: "Boat trips from Mirissa to spot whales and dolphins.", photo: "/images/experience/experience-02.webp" },
  { name: "Coconut Hill", category: "cult", position: [5.9393, 80.4681], icon: "palm", distance: "≈ 9 km", text: "The palm-covered headland with the famous view." },
];

const VIEWS = [
  { label: "Walking distance", ids: [0, 1, 2, 3, 4] },
  { label: "All nearby", ids: PLACES.map((_, i) => i) },
  { label: "Matara side", ids: [0, 5, 6] },
  { label: "Mirissa", ids: [0, 7, 8, 9] },
];

const ICONS: Record<string, string> = {
  palm: '<path d="M50 94Q54 62 46 40M46 40Q24 28 8 40M46 40Q34 18 16 14M46 40Q58 16 82 16M46 40Q72 30 92 46M46 40Q66 42 76 60"/>',
  shell: '<path d="M50 90 8 44Q10 16 30 22Q38 6 50 14Q62 6 70 22Q90 16 92 44Z"/><path d="M50 90 30 24M50 90V16M50 90 70 24"/>',
  turtle: '<ellipse cx="50" cy="56" rx="22" ry="26"/><path d="M50 32V80M32 44 68 68M68 44 32 68"/><circle cx="50" cy="18" r="9"/><path d="M30 42Q8 30 6 50Q20 50 30 56M70 42Q92 30 94 50Q80 50 70 56M36 76 24 92Q38 92 42 82M64 76 76 92Q62 92 58 82"/>',
  glass: '<path d="M22 20H78L50 56ZM50 56V84M34 84H66M62 8 70 22"/>',
  moon: '<path d="M66 18A34 34 0 1 0 82 66A28 28 0 0 1 66 18Z"/>',
  temple: '<path d="M16 90H84M26 90V62H74V90M30 62Q50 18 70 62M50 18V6"/>',
  light: '<path d="M36 92 42 36H58L64 92ZM42 36H58M44 22H56V36M50 10V22M28 16 44 24M72 16 56 24M38 62H62"/>',
  sun: '<circle cx="50" cy="58" r="18"/><path d="M50 24V10M20 58H6M94 58H80M28 36 18 26M72 36 82 26M8 90H92"/>',
  whale: '<path d="M50 90V56M50 56C40 56 24 46 14 24C28 28 40 34 50 46C60 34 72 28 86 24C76 46 60 56 50 56Z"/>',
};

// Fade in when scrolled into view
const fadeIn = {
  initial: {
    opacity: 0,
    y: 20,
  },
  whileInView: {
    opacity: 1,
    y: 0,
  },
  viewport: {
    once: true,
  },
  transition: {
    duration: 0.6,
  },
};

const pinHtml = (p: Place) =>
  `<span class="bp-pin" style="background:${CATEGORIES[p.category].color}"><svg viewBox="0 0 100 100">${ICONS[p.icon]}</svg></span>`;

export default function Nearby() {
  const [view, setView] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [ready, setReady] = useState(false);
  const mapEl = useRef<HTMLDivElement>(null);
  const cardEl = useRef<HTMLElement>(null);
  const api = useRef<{ refit: () => void; refresh: () => void } | null>(null);
  const viewRef = useRef(view);
  const selectedRef = useRef(selected);

  // Create the map once, in the browser only (Leaflet needs `window`)
  useEffect(() => {
    let cancelled = false;
    let remove = () => {};

    import("leaflet").then(({ default: L }) => {
      if (cancelled || !mapEl.current) return;

      const map = L.map(mapEl.current, { zoomSnap: 0.25, scrollWheelZoom: false });
      remove = () => map.remove();
      map.attributionControl.setPrefix("Leaflet");
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: "© OpenStreetMap contributors",
      }).addTo(map);

      const lines = L.layerGroup().addTo(map);
      const markers: Marker[] = PLACES.map((p, i) =>
        L.marker(p.position, {
          title: p.name,
          icon: L.divIcon({
            className: "bp-mk",
            iconSize: [40, 40],
            iconAnchor: [20, 20],
            html: `${pinHtml(p)}<span class="bp-lb">${p.name}</span>`,
          }),
        }).on("click", () => setSelected(i)),
      );

      // Keep icons apart, then place each name where it does not cover anything
      const layout = () => {
        const zoom = map.getZoom();
        const real = PLACES.map((p) => map.project(p.position, zoom));
        const pts = real.map((a) => L.point(a.x, a.y));

        for (let k = 0; k < 80; k++)
          for (let i = 0; i < pts.length; i++)
            for (let j = i + 1; j < pts.length; j++) {
              const dx = pts[j].x - pts[i].x;
              const dy = pts[j].y - pts[i].y;
              const d = Math.hypot(dx, dy) || 0.01;
              if (d < 44) {
                const s = (44 - d) / d / 2;
                pts[i].x -= dx * s;
                pts[i].y -= dy * s;
                pts[j].x += dx * s;
                pts[j].y += dy * s;
              }
            }

        lines.clearLayers();
        pts.forEach((a, i) => {
          markers[i].setLatLng(map.unproject(a, zoom));
          if (a.distanceTo(real[i]) > 8) {
            const line = { color: "#13284a", weight: 1.5, opacity: 0.6, interactive: false };
            L.polyline([PLACES[i].position, markers[i].getLatLng()], line).addTo(lines);
            L.circleMarker(PLACES[i].position, { radius: 3, color: "#13284a", fillOpacity: 1, interactive: false }).addTo(lines);
          }
        });

        const taken = pts.map((a) => [a.x - 20, a.y - 20, a.x + 20, a.y + 20]);
        const bounds = map.getPixelBounds();
        const inView = VIEWS[viewRef.current].ids;
        const rank = (i: number) => (i === selectedRef.current ? 2 : inView.includes(i) ? 1 : 0);

        PLACES.map((_, i) => i)
          .sort((a, b) => rank(b) - rank(a))
          .forEach((i) => {
            const label = markers[i].getElement()?.querySelector<HTMLElement>(".bp-lb");
            if (!label) return;
            label.style.display = "block";
            const w = label.offsetWidth;
            const h = label.offsetHeight;
            const a = pts[i];
            const options = [
              [-w / 2, 23], [-w / 2, -23 - h], [23, -h / 2], [-23 - w, -h / 2],
              [14, 14], [-14 - w, 14], [14, -14 - h], [-14 - w, -14 - h],
            ];
            const boxAt = ([x, y]: number[]) => [a.x + x, a.y + y, a.x + x + w, a.y + y + h];
            let spot = options.find((option) => {
              const r = boxAt(option);
              return (
                r[0] > bounds.min!.x + 2 && r[2] < bounds.max!.x - 2 &&
                r[1] > bounds.min!.y + 2 && r[3] < bounds.max!.y - 16 &&
                !taken.some((t) => r[0] < t[2] && r[2] > t[0] && r[1] < t[3] && r[3] > t[1])
              );
            });
            if (!spot && i === selectedRef.current) spot = options[0];
            if (!spot) {
              label.style.display = "none";
              return;
            }
            label.style.left = `${20 + spot[0]}px`;
            label.style.top = `${20 + spot[1]}px`;
            taken.push(boxAt(spot));
          });
      };

      const mark = () =>
        markers.forEach((m, i) => {
          m.getElement()?.classList.toggle("bp-on", i === selectedRef.current);
          m.setZIndexOffset(i === selectedRef.current ? 1000 : 0);
        });

      const fit = () => {
        const points = VIEWS[viewRef.current].ids.map((i) => PLACES[i].position);
        map.fitBounds(L.latLngBounds(points), { padding: [55, 55], maxZoom: 16, animate: false });
      };

      fit();

      markers.forEach((marker) => marker.addTo(map));
      map.on("zoomend moveend resize", layout);

      const frameId = requestAnimationFrame(() => {
        if (cancelled) return;

        map.invalidateSize();
        fit();
        layout();
      });

      remove = () => {
        cancelAnimationFrame(frameId);
        map.remove();
      };

      api.current = {
        refit: () => {
          fit();
          layout();
        },
        refresh: () => {
          mark();
          layout();
        },
      };

      setReady(true);
    });

    return () => {
      cancelled = true;
      api.current = null;
      remove();
    };
  }, []);

  useEffect(() => {
    viewRef.current = view;
    api.current?.refit();
  }, [view, ready]);

  useEffect(() => {
    selectedRef.current = selected;
    api.current?.refresh();
    if (selected !== null) cardEl.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [selected, ready]);

  const changeView = (i: number) => {
    if (selected !== null && !VIEWS[i].ids.includes(selected)) setSelected(null);
    setView(i);
  };

  const place = selected === null ? null : PLACES[selected];

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="nearby"
        className="overflow-hidden bg-paper px-5 pb-4 pt-20 md:px-10 md:pb-6 md:pt-28"
      >

        {/* Section heading */}
        <motion.div
          {...fadeIn}
          className="mx-auto max-w-5xl text-center"
        >
          <h2 className="font-display text-[42px] leading-none text-navy sm:text-[56px] md:text-[80px]">
            Location and
            <br />
            <span className="not-italic">
              Nearby Activities
            </span>
          </h2>
        </motion.div>

        {/* Interactive map and selected place */}

        <div className="brizo-section-content nearby-wrap mx-auto max-w-[1020px]">
          <div className="mx-auto grid w-full max-w-md grid-cols-2 gap-2.5 pb-4 md:flex md:max-w-none md:justify-center">
            {VIEWS.map((v, i) => (
              <button
                key={v.label}
                type="button"
                aria-pressed={i === view}
                onClick={() => changeView(i)}
                className={`w-full cursor-pointer rounded-full border px-3 py-3
                  text-center text-[13px] font-semibold transition-colors
                  sm:text-[14px] md:w-auto md:px-5
                  ${
                    i === view
                      ? "border-navy bg-navy text-white"
                      : "border-navy/15 bg-white text-navy"
                  }`}
              >
                {v.label}
              </button>
            ))}
          </div>
          <div ref={mapEl} className="nearby-map" />

          {place && selected !== null ? (
            <motion.article
              key={selected}
              ref={cardEl}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              aria-live="polite"
              className="bp-card relative mt-3 overflow-hidden rounded-3xl border border-navy/10 bg-white shadow-lg md:flex"
            >
              {place.photo && (
                <img
                  src={place.photo}
                  alt={place.name}
                  className="h-48 w-full object-cover md:h-auto md:w-72"
                />
              )}

              <div className="flex-1 p-5">
                <div className="flex items-center gap-4 pr-10">
                  <span dangerouslySetInnerHTML={{ __html: pinHtml(place) }} />
                  <div>
                    <p
                      className="text-[12px] font-bold uppercase tracking-[0.12em]"
                      style={{ color: CATEGORIES[place.category].color }}
                    >
                      {CATEGORIES[place.category].label}
                    </p>
                    <h3 className="font-display text-[28px] leading-tight text-navy">{place.name}</h3>
                  </div>
                </div>

                <p className="my-3 text-[15px] leading-relaxed text-navy/75">{place.text}</p>

                <div className="flex items-center justify-between gap-3">
                  <span className="text-[14px] font-bold">{place.distance}</span>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${place.name}, Matara, Sri Lanka`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-navy px-5 py-2.5 text-[14px] font-semibold text-white"
                  >
                    Google Maps
                  </a>
                </div>
              </div>

              <button
                type="button"
                aria-label="Close"
                onClick={() => setSelected(null)}
                className="absolute right-3 top-3 h-9 w-9 cursor-pointer rounded-full border border-navy/15 bg-white text-[20px] leading-none text-navy"
              >
                ×
              </button>
            </motion.article>
          ) : (
            <p className="py-4 text-center text-[16px] text-navy/70">Tap an icon to see details</p>
          )}
        </div>

        {/* Discover the southern coast */}

        <motion.div
          {...fadeIn}
          className="brizo-section-content mx-auto max-w-5xl"
        >
          <div className="grid items-center gap-6 md:grid-cols-2 md:gap-10">

            {/* Left side - Heading */}
            <div className="text-center md:border-r md:border-[#B59A65]/40 md:py-2 md:pr-10 md:text-left">
              <h3 className="font-display text-[34px] leading-[1.1] text-navy sm:text-[40px] md:text-[48px]">
                Discover the
                <br className="hidden md:block" />
                {" "}southern coast.
              </h3>
            </div>

            {/* Right side - Description */}
            <div className="text-center md:text-left">
              <p className="text-[15px] leading-[1.8] text-navy/75 md:text-[17px]">
                Explore nearby beaches, coastal attractions,
                local dining and memorable experiences during
                your stay. Ask our team about hidden coastal
                spots and local favourites.
              </p>
            </div>

          </div>
        </motion.div>

      </section>
    </MotionConfig>
  );
}
