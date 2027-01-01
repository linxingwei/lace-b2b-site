import type { Metadata } from "next";
import Link from "next/link";
import CategoryPage from "@/components/CategoryPage";
import { categoryBySlug } from "@/lib/site-data";

const category = categoryBySlug["bridal-lace"];

export const metadata: Metadata = {
  title: "Bridal Lace Fabric | Embroidered Tulle & Beaded Lace",
  description:
    "Explore embroidered tulle bridal lace with gown and fabric photos. Compare 3D floral and beaded styles; ask VELORACE LACE about MOQ, samples and shipping.",
  alternates: { canonical: "/bridal-lace" },
  openGraph: {
    title: "Bridal Lace Fabric | VELORACE LACE",
    description:
      "Explore fine embroidered tulle, 3D floral and beaded bridal lace. View fabric and gown photos and request specifications, samples and a quote.",
    url: "/bridal-lace",
    type: "website",
    images: [{ url: "/products/fine-embroidered-tulle/off-shoulder-wedding-gown.png", width: 550, height: 740, alt: "Floral embroidered tulle lace wedding gown application" }],
  },
};

const bridalFaqs = [
  ["Can you supply hand-beaded or pearl-and-crystal bridal lace for couture gowns?", "Send reference photos or a swatch of the beadwork, pearl and crystal effect you need. We review the construction route for your design and confirm feasibility at the mockup and physical sample stage before any bulk order. Price and minimum quantity are confirmed per design after review — contact us on WhatsApp +86 157 6795 6637 with your references and approximate quantity."],
  ["Do you offer Chantilly-style lace for veils and bridal overlays?", "Share the Chantilly pattern, width and application (veil edge, overlay, sleeves or bodice) you are sourcing. We check the suitable base, motif scale and edge construction for development, and a physical sample is approved before production. Minimum quantity and price are confirmed per design."],
  ["How do bridal designers start a custom lace order with VELORACE?", "Start with a reference image, preferred colors, target width and approximate quantity. We review the embroidery construction, prepare a mockup for approval, then a physical sample; bulk production follows the approved sample. Send your references on WhatsApp +86 157 6795 6637."],
  ["What is the MOQ and lead time for bridal lace?", "MOQ and lead time depend on the design, beadwork level and production method, so we confirm them per design after reviewing your reference and quantity rather than publishing a generic number."],
] as const;

export default function Page() {
  return <>
    <CategoryPage category={category}>
      <div className="mx-auto max-w-6xl px-5 pt-8">
        <p className="max-w-3xl text-lg leading-8">Choose bridal lace fabric for continuous gown panels, skirts, sleeves and veil overlays. For individual decorative motifs or mirrored embroidery pairs, explore our <Link className="font-semibold underline" href="/bridal-lace-applique">custom bridal lace appliques</Link>.</p>
      </div>
    </CategoryPage>
    <section className="mx-auto max-w-6xl px-5 pb-14">
      <div className="rounded-2xl border border-neutral-200 p-6 md:p-8">
        <p className="text-sm font-semibold uppercase tracking-wider">Featured bridal material</p>
        <h2 className="mt-2 text-2xl font-semibold">Fine Embroidered Tulle Bridal Lace</h2>
        <p className="mt-3 max-w-3xl text-neutral-700">Compare real fabric panels, embroidery details, scalloped borders and wedding gown applications before requesting a physical sample.</p>
        <Link className="mt-5 inline-block font-semibold underline" href="/bridal-lace/embroidered-tulle">View fine embroidered tulle bridal lace</Link><p className="mt-4 text-neutral-700">For gown bodices and veils, compare fabric panels with <Link className="font-semibold underline" href="/bridal-lace-applique">bridal lace appliqué motifs and matched pairs</Link>.</p>
      </div>
    </section>
    <section className="mx-auto max-w-6xl px-5 pb-14">
      <h2 className="text-3xl font-semibold">Bridal lace sourcing FAQ</h2>
      {bridalFaqs.map(([q, a]) => <article className="mt-6" key={q}><h3 className="text-xl font-semibold">{q}</h3><p className="mt-2 leading-7 text-neutral-700">{a}</p></article>)}
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify({"@context":"https://schema.org","@type":"FAQPage",mainEntity:bridalFaqs.map(([name,text])=>({"@type":"Question",name,acceptedAnswer:{"@type":"Answer",text}}))})}} />
    </section>
  </>;
}
