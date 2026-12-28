import Image from "next/image";
import Link from "next/link";

const directory = "/images/sourcing-references/";

type Reference = {
  file: string;
  width: number;
  height: number;
  title: string;
  alt: string;
  description: string;
  href?: string;
};

export const sourcingReferences = {
  valentine: { file: "valentine-embroidered-lace-trim.webp", width: 1100, height: 783, title: "Valentine's motif references", alt: "Pink and red embroidered lace trim designs with hearts, teddy bears, strawberries, bows and love letters", description: "Compare motifs and repeat spacing for Valentine's boutique accessories." },
  easter: { file: "easter-embroidered-lace-trim.webp", width: 1100, height: 916, title: "Easter and spring motif references", alt: "Pastel embroidered lace trim designs with Easter eggs, chicks, bunnies, tulips and spring flowers on scalloped mesh", description: "Review the palette and motif scale for spring hair bow and accessory development." },
  bows: { file: "decorative-lace-bow-overlay-examples.webp", width: 656, height: 582, title: "Lace overlay on satin bows", alt: "Four finished satin bow application examples with colorful embroidered tulle lace overlays", description: "See how embroidery placement and motif scale read after folding." },
  satinBows: { file: "embroidered-lace-satin-bow-applications.webp", width: 1100, height: 516, title: "Pastel bow application examples", alt: "Eight pastel satin hair bows decorated with narrow multicolor embroidered lace overlays", description: "Compare coordinating ribbon colors and repeat placement across a collection." },
  tealAbaya: { file: "teal-abaya-lace-neckline-cuff.webp", width: 398, height: 560, title: "Abaya neckline and cuff application", alt: "Dark teal abaya with matching floral cutwork lace along the front opening and sleeve cuffs", description: "Review trim width and placement around the neckline, opening, and cuffs." },
  blackAbaya: { file: "black-abaya-multicolor-floral-embellishment.webp", width: 402, height: 452, title: "Embellished abaya application", alt: "Black abaya with purple multicolor floral embellishment along the opening and sleeve cuff", description: "Use the placement as a reference for decorative embroidery and embellishment." },
  abayaPalette: { file: "abaya-lace-cuff-neckline-applications.webp", width: 1100, height: 389, title: "Cuff and neckline color directions", alt: "Four robe and abaya application references in sage green, pink, burgundy and grey-green with lace borders", description: "Coordinate thread and garment colors around the finished design." },
  coloredTrim: { file: "colored-floral-cutwork-lace-trim.webp", width: 824, height: 566, title: "Colored floral cutwork lace", alt: "Brown, teal, grey, purple, burgundy and navy floral cutwork decorative lace trim examples", description: "Review motif shape, edge and color for apparel and robe trim." },
  multicolorTrim: { file: "multicolor-decorative-floral-lace-edging.webp", width: 824, height: 452, title: "Multicolor floral decorative edging", alt: "Several multicolor floral decorative lace edgings on mesh and contrasting borders", description: "Compare color combinations and decorative finishes for fashion applications." },
  blackTrim: { file: "black-cutwork-lace-border.webp", width: 1100, height: 405, title: "Black decorative lace borders", alt: "Black ornamental cutwork lace trims with geometric, scalloped and floral edges on tan backing", description: "Evaluate edge construction and repeat for dark garment trim." },
  whiteTrim: { file: "white-floral-and-fringe-lace-trim.webp", width: 776, height: 588, title: "White floral and fringe lace", alt: "Four white floral openwork lace trim references with scalloped and hanging fringe edges", description: "Compare openwork and fringe directions for garment decoration." },
} satisfies Record<string, Reference>;

export type SourcingReferenceKey = keyof typeof sourcingReferences;

export default function SourcingReferenceGallery({ id, title, description, items, className = "", links }: {
  id: string;
  title: string;
  description: string;
  items: readonly SourcingReferenceKey[];
  className?: string;
  links?: Partial<Record<SourcingReferenceKey, string>>;
}) {
  return (
    <section id={id} className={className} aria-labelledby={id + "-title"} style={{ paddingTop: "2rem", paddingBottom: "2rem", scrollMarginTop: "112px" }}>
      <h2 id={id + "-title"} style={{ fontSize: "clamp(1.6rem, 3vw, 2.2rem)", fontWeight: 600, lineHeight: 1.2 }}>{title}</h2>
      <p style={{ marginTop: "0.75rem", maxWidth: "72ch", lineHeight: 1.65 }}>{description}</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 240px), 1fr))", gap: "1.25rem", marginTop: "1.5rem" }}>
        {items.map((key) => {
          const item = sourcingReferences[key];
          const href = links?.[key];
          const src = directory + item.file;
          return <figure key={key} style={{ minWidth: 0, margin: 0, overflow: "hidden", border: "1px solid #dedbd6", borderRadius: "0.8rem", background: "#fff" }}>
            <a href={href || src} aria-label={href ? item.title + " – explore sourcing" : "View full image: " + item.title} style={{ display: "block", background: "#f7f5f2", aspectRatio: "4 / 3", overflow: "hidden" }}>
              <Image src={src} alt={item.alt} width={item.width} height={item.height} sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 33vw" style={{ display: "block", width: "100%", height: "100%", objectFit: "contain" }} />
            </a>
            <figcaption style={{ padding: "1rem" }}>
              <h3 style={{ fontSize: "1.05rem", fontWeight: 600, lineHeight: 1.3 }}>{item.title}</h3>
              <p style={{ fontSize: "0.88rem", lineHeight: 1.55, marginTop: "0.5rem" }}>{item.description}</p>
              {href && <Link href={href} className="text-link" style={{ display: "inline-block", marginTop: "0.6rem" }}>Explore sourcing options →</Link>}
            </figcaption>
          </figure>;
        })}
      </div>
      <p style={{ fontSize: "0.82rem", lineHeight: 1.5, color: "#57534e", marginTop: "1rem" }}>Authorized supplier reference imagery, presented for sourcing and design discussion. Not VELORACE factory photos, completed customer orders or a stock guarantee. Construction, availability, MOQ, price and lead time are reviewed per design.</p>
    </section>
  );
}
