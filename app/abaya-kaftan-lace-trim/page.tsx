import Link from "next/link";
import WhatsAppLink from "@/components/WhatsAppLink";
import SourcingReferenceGallery from "@/components/SourcingReferenceGallery";
import { createPageMetadata } from "@/lib/seo";

const path = "/abaya-kaftan-lace-trim";
export const metadata = createPageMetadata(
  "Abaya & Kaftan Lace Trim | Custom Embroidered Lace Sourcing",
  "Explore colored, floral and decorative lace trim references for abaya and kaftan necklines, cuffs and garment edges. Request project-specific sourcing and sample review.",
  path,
  "/images/sourcing-references/abaya-lace-cuff-neckline-applications.webp"
);

const requirements = [
  ["Placement", "Front opening, neckline, cuff, sleeve, hem or panel edge. Share the garment pattern or a photo of where the trim should be applied."],
  ["Construction", "Share the desired openwork, embroidered mesh, geometric or floral motif and any embellishment requirements. Material and technique are reviewed per design."],
  ["Width & color", "Send finished width, repeat, garment fabric and desired thread palette. Contrast and drape should be checked on a physical sample."],
  ["Order details", "Share intended quantity in meters or yards, destination and target date. Availability, sampling, MOQ, price and lead time are confirmed after review."],
] as const;

const faq = [
  ["Can I source lace trim for abaya sleeves and necklines?", "VELORACE LACE can review your reference and intended placement for decorative trim sourcing or custom development. We confirm the available construction and sample route per design."],
  ["Can the lace color match my robe fabric?", "Send your garment swatch or color reference together with the artwork and target width. The final thread palette and appearance should be checked on a physical sample."],
  ["Are the pictured styles in stock?", "No stock commitment is implied. The gallery uses authorized supplier reference imagery for design discussion. Availability and specifications must be checked before ordering."],
  ["Can I request a sample before bulk production?", "Yes. Share the intended application, width, colors and order length so a suitable sample route can be reviewed before a bulk order is confirmed."],
] as const;

export default function AbayaKaftanLacePage() {
  return <main className="mx-auto max-w-6xl px-5 py-10 md:py-16">
    <nav aria-label="Breadcrumb" className="mb-6 text-sm text-neutral-600"><Link href="/">Home</Link> / <Link href="/lace-trim">Lace Trim</Link> / Abaya &amp; Kaftan</nav>
    <section className="max-w-4xl">
      <p className="mb-3 text-sm font-semibold uppercase tracking-wider">Middle Eastern fashion · B2B lace sourcing</p>
      <h1 className="text-4xl font-semibold leading-tight md:text-6xl">Custom Abaya &amp; Kaftan Lace Trim Sourcing</h1>
      <p className="mt-6 text-lg leading-8 text-neutral-700">Explore floral, geometric, colored and decorative lace trim directions for abaya and kaftan necklines, front openings, cuffs and garment edges. VELORACE LACE reviews your design brief, intended application, color palette and quantity to check sourcing options and custom sample feasibility.</p>
      <div className="mt-7 flex flex-wrap gap-3">
        <WhatsAppLink className="button button-whatsapp" message="Hello VELORACE LACE, I am sourcing abaya or kaftan lace trim. I can share a reference image, garment placement, width, colors, quantity and destination." productCategory="Abaya & Kaftan Lace Trim" placement="abaya_hero">Send your reference on WhatsApp</WhatsAppLink>
        <Link className="button button-dark" href="/contact" data-product-category="Abaya & Kaftan Lace Trim" data-cta-placement="abaya_hero_quote">Request samples &amp; quote</Link>
      </div>
    </section>
    <SourcingReferenceGallery id="abaya-application-references" title="See lace on finished robe applications" description="Discuss garment placement, color coordination, trim scale and decorative detail before ordering." items={["tealAbaya", "blackAbaya", "abayaPalette"]} />
    <SourcingReferenceGallery id="abaya-trim-references" title="Compare decorative trim directions" description="Choose a reference for the lace motif, edge, color and construction, then send the target garment brief." items={["coloredTrim", "multicolorTrim", "blackTrim", "whiteTrim"]} />
    <section className="mt-10"><h2 className="text-3xl font-semibold">Prepare your abaya lace trim sourcing brief</h2>
      <div className="mt-6 grid gap-4 md:grid-cols-2">{requirements.map(([title, description]) => <article key={title} className="rounded-2xl border border-neutral-200 p-6"><h3 className="text-xl font-semibold">{title}</h3><p className="mt-3 leading-7 text-neutral-700">{description}</p></article>)}</div>
    </section>
    <section className="mt-10"><h2 className="text-3xl font-semibold">Frequently asked questions</h2><div className="mt-6 divide-y">{faq.map(([q, a]) => <article key={q} className="py-5"><h3 className="text-xl font-semibold">{q}</h3><p className="mt-2 leading-7 text-neutral-700">{a}</p></article>)}</div></section>
    <section className="mt-10 rounded-2xl bg-neutral-100 p-7 md:p-10"><h2 className="text-3xl font-semibold">Discuss your abaya or kaftan collection</h2><p className="mt-4 leading-7 text-neutral-700">Send your reference, garment placement, target color and width, quantity and destination. Also explore <Link href="/custom-design" className="font-semibold underline">custom embroidery development</Link>, <Link href="/lace-trim" className="font-semibold underline">wholesale lace trim</Link> and <Link href="/beaded-patches" className="font-semibold underline">decorative beaded patches</Link>.</p><Link className="button button-dark mt-5" href="/contact" data-product-category="Abaya & Kaftan Lace Trim" data-cta-placement="abaya_footer_quote">Request a project quote</Link></section>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify({"@context":"https://schema.org","@type":"FAQPage",mainEntity:faq.map(([name,text])=>({"@type":"Question",name,acceptedAnswer:{"@type":"Answer",text}}))})}} />
  </main>;
}
