const PHOTOS = [
  { n: "01", caption: "By the pool", tall: false, src: "/images/about/about-pool.webp" },
  { n: "02", caption: "On the roof", tall: true, src: "/images/about/about-roof.webp" },
  { n: "03", caption: "Up the steps", tall: false, src: "/images/about/about-steps.webp" },
];

export default function Gallery() {
  return (
    <section className="bg-paper px-5 pb-24 md:px-10 md:pb-32">
      <div className="mx-auto grid max-w-5xl grid-cols-1 items-end gap-10 sm:grid-cols-3 sm:gap-6 md:gap-10">
        {PHOTOS.map((photo) => (
          <figure
            key={photo.n}
            className={`mx-auto w-full max-w-[320px] ${photo.tall ? "sm:max-w-none" : "sm:max-w-[88%]"}`}
          >
            <div className={`overflow-hidden rounded-t-full ${photo.tall ? "aspect-[3/4.2]" : "aspect-[3/4]"}`}>
              <img src={photo.src} alt={photo.caption} className="h-full w-full object-cover" />
            </div>
            <figcaption className="mt-5 text-center">
              <span className="block text-[12px] font-medium tabular-nums text-navy/60">{photo.n}</span>
              <span className="mt-1 block font-display text-[24px] leading-tight md:text-[28px]">{photo.caption}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
