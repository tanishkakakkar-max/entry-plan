import Link from "next/link";

// The band at the end of every page: try it on your own brand.
// Each page passes its own scenery photo for the taped polaroid.
const PHOTOS = {
  window: { src: "/photos/window.jpg", w: 700, h: 938, caption: "next stop?" },
  sail: { src: "/photos/sail.jpg", w: 700, h: 1244, caption: "set sail" },
  palm: { src: "/photos/palm.jpg", w: 900, h: 621, caption: "sunny side up" },
  cove: { src: "/photos/cove.jpg", w: 900, h: 641, caption: "found it!" },
  lake: { src: "/photos/lake.jpg", w: 900, h: 644, caption: "the long way round" },
} as const;

export function PlanCta({
  title = "Ready to see where your brand fits?",
  text = "Get a free code with 5 plans. Pick a country, tell us about your brand, and get your plan in about 2 minutes.",
  photo = "window",
}: {
  title?: string;
  text?: string;
  photo?: keyof typeof PHOTOS;
}) {
  const ph = PHOTOS[photo];
  return (
    <section className="plan-cta reveal no-print">
      <div className="wrap plan-cta-inner">
        <figure className="polaroid cta-polaroid" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={ph.src} alt="" width={ph.w} height={ph.h} />
          <figcaption>{ph.caption}</figcaption>
        </figure>
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <div className="plan-cta-actions">
          <Link href="/create" className="btn btn-light">
            Make my plan, 5 free
          </Link>
          <Link href="/samples" className="btn btn-line-light">
            Read a sample first
          </Link>
        </div>
      </div>
    </section>
  );
}
