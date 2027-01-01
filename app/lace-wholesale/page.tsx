import Link from "next/link";
import WhatsAppLink from "@/components/WhatsAppLink";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata(
  "Lace Wholesale | Custom Embroidered Lace Trim & Fabric | VELORACE LACE",
  "Buy lace wholesale from a Guangzhou supplier. Custom embroidered lace trim and fabric from your artwork, multicolor embroidery, trial orders by the yard, and samples before bulk. WhatsApp +86 157 6795 6637.",
  "/lace-wholesale"
);

const range = [
  ["Multicolor embroidered lace trim", "/custom-multicolor-embroidered-lace", "Embroidered trim on mesh / tulle, several thread colors in one motif", "Hair bows, childrenswear, fashion trims", "Yes — motif, colors, width, repeat"],
  ["Embroidered lace fabric", "/embroidery-lace", "Embroidered lace on mesh, organza and suitable specialty bases", "Dresses, blouses, bridal accessories, garment panels", "Yes — motif, colors, base, edge"],
  ["3D floral appliques", "/3d-flower-applique", "Layered 3D flower appliques, beaded options", "Bridal gowns, veils, occasionwear", "Yes — motif, size, beading"],
  ["Beaded patches", "/beaded-patches", "Beaded patches with rope", "Accessories, garments, gifts", "Yes — design, colors"],
  ["Bridal lace applique", "/bridal-lace-applique", "Large-motif appliques on fine mesh", "Bridal designers, veil makers", "Yes — motif, size"],
  ["Hair bow lace trim", "/hair-bow-lace", "Narrow embroidered tulle trim, small dense motifs", "Children's hair bows, boutique accessories", "Yes — motif, colors, width"],
] as const;
const steps = [
  ["Send your reference", "Artwork, product photo or motif direction, plus preferred colors and approximate quantity."],
  ["Construction review", "Motif scale, repeat, width, base, edge and multicolor thread plan are evaluated for your application."],
  ["Physical sample", "A sample is prepared for approval before bulk production."],
  ["Bulk order", "MOQ, quotation, lead time, packing and shipping are confirmed for the approved construction and quantity."],
] as const;
const buyers = [
  ["Hair bow & children's boutiques", "Narrow embroidered tulle trim for bows", "/hair-bow-lace"],
  ["Bridal designers & veil makers", "Appliques and embroidered tulle", "/bridal-lace-applique"],
  ["Fashion brands & apparel manufacturers", "Custom embroidery trims", "/embroidery-lace"],
  ["Lace & fabric wholesalers", "Custom designs for resale", "/embroidery-lace"],
] as const;
const faqs = [
  ["What is the minimum order quantity for wholesale lace?", "MOQ is confirmed per design after construction review — it depends on width, stitch density and finishing. Trial orders by the yard are available so you can check quality before a larger order. Our published MOQ of 10 pieces applies to 3D flower appliques, not other bridal applique constructions or trim by the yard."],
  ["Can I buy lace trim by the yard before ordering bulk?", "Yes. Our lace trim by the yard trial is made for first orders — choose a design direction, confirm colors and quantity, and start with a trial before a bulk order."],
  ["Can you make lace from my own artwork?", "Yes. Send your artwork or a reference image. We review motif scale, repeat, width, base, edge and thread colors, then develop a physical sample for approval before bulk production."],
  ["What types of lace can I buy wholesale?", "Multicolor embroidered lace trim on mesh or tulle, embroidered lace fabric, 3D floral appliques, beaded patches, bridal lace appliques and hair bow lace trim. All can be developed from artwork or reference images — see the range table above."],
  ["Do you ship wholesale lace orders worldwide?", "Yes. Export packing and international shipping are coordinated for the destination. Share your destination and target date in your first message so production and logistics can be reviewed together."],
  ["How do I get a wholesale lace quote?", "Send a reference image or artwork, finished width, base fabric, colors, approximate quantity, finishing, and destination. We review the brief and prepare an itemized quotation; confirm the sample route in the reply."],
] as const;

export default function LaceWholesalePage() {
  return <main className="mx-auto max-w-6xl px-5 py-10 md:py-16">
    <nav className="mb-6 text-sm"><Link href="/">Home</Link> / Lace Wholesale</nav>
    <header className="max-w-4xl">
      <p className="text-sm uppercase tracking-wider">B2B custom embroidery supply</p>
      <h1 className="mt-3 text-4xl font-semibold md:text-6xl">Lace Wholesale — Custom Embroidered Lace Trim for Brands &amp; Boutiques</h1>
      <p className="mt-6 text-lg leading-8">VELORACE LACE supplies wholesale lace trim and custom embroidered lace fabric to fashion brands, boutiques, bridal designers and fabric wholesalers. To order a trial length or request a bulk quote, send your reference image, target width, quantity and destination via <WhatsAppLink className="font-semibold underline" message="Hello VELORACE LACE, I would like a wholesale lace quotation. I can send my design number or artwork, finished width, preferred colors, approximate quantity and unit, and destination." productCategory="Lace Wholesale" placement="lace_wholesale_intro">WhatsApp +86 157 6795 6637</WhatsAppLink>. MOQ, price and lead time are confirmed per design.</p>
      <Link className="mt-6 inline-block rounded-full bg-black px-6 py-3 text-white" href="/contact">Send reference + width + quantity → sample & quote</Link>
    </header>
    <section className="mt-10 rounded-xl border p-6"><h2 className="text-2xl font-semibold">Looking specifically for lace trim?</h2><p className="mt-3 leading-7">For continuous decorative borders and embroidered edgings, explore our <Link className="font-semibold underline" href="/lace-trim">wholesale lace trim and custom lace trim</Link> collection, or review <Link className="font-semibold underline" href="/embroidery-lace">embroidered lace trim by design</Link>. Compare bulk sourcing with reference-led sample development, then request a quote based on your width and quantity.</p></section>
    <section className="mt-12">
      <h2 className="text-3xl font-semibold">Wholesale lace range</h2>
      <p className="mt-4 leading-7">Explore our lace wholesale range. Final construction and customization options are confirmed after design review.</p>
      <div className="mt-5 overflow-x-auto rounded-xl border" role="region" aria-label="Wholesale lace range" tabIndex={0}>
        <table className="w-full min-w-[580px] text-left text-sm md:text-base">
          <thead className="bg-neutral-900 text-white"><tr>{["Product range", "Construction", "Applications", "Customization"].map(h => <th key={h} scope="col" className="p-3">{h}</th>)}</tr></thead>
          <tbody>{range.map(([name,href,construction,applications,customization],i) => <tr key={href} className={i%2?"bg-white":"bg-neutral-50"}><th scope="row" className="p-3 align-top"><Link className="underline" href={href}>{name}</Link></th><td className="p-3 align-top">{construction}</td><td className="p-3 align-top">{applications}</td><td className="p-3 align-top">{customization}</td></tr>)}</tbody>
        </table>
      </div>
    </section>
    <section className="mt-16"><h2 className="text-3xl font-semibold">How wholesale ordering works</h2><ol className="mt-6 grid gap-5 md:grid-cols-2">{steps.map(([title,body],i)=><li key={title} className="rounded-xl bg-neutral-100 p-6"><h3 className="text-xl font-semibold">{i+1}. {title}</h3><p className="mt-3 leading-7">{body}</p></li>)}</ol><p className="mt-5 leading-7">Custom designs start with a design mockup you approve first — <Link className="underline" href="/custom-multicolor-embroidered-lace">see how custom works</Link>.</p></section>
    <section className="mt-16"><h2 className="text-3xl font-semibold">Try before you buy bulk</h2><p className="mt-4 leading-7">Not sure yet? Start with a <Link className="underline" href="/lace-trim-by-the-yard-trial">lace trim trial order by the yard</Link> — check the base, embroidery definition, color balance and fit on your finished product before committing to bulk. For bulk planning, quantity-based quotation review is available at 100, 250, 500 and 1,000 yards, after design and construction are defined.</p></section>
    <section className="mt-16"><h2 className="text-3xl font-semibold">What to include in a wholesale inquiry</h2><p className="mt-4 leading-7">For repeat orders, provide the design number or clear reference photo, desired quantity and unit (yards, metres, pieces, pairs or sets), and destination. For a custom embroidered trim, include finished width, motif repeat, base fabric, edge finish and target colors; see our <Link className="underline" href="/custom-design">artwork-to-sample development process</Link>. Confirm sample availability and packing before bulk.</p></section>
    <section className="mt-16"><h2 className="text-3xl font-semibold">What affects your wholesale lace price</h2><p className="mt-4 leading-7">Wholesale lace pricing depends on finished width, stitch density, base fabric, thread and materials, finishing, and order quantity. There is no single per-yard price for custom lace. Send your specification for an itemized quotation.</p></section>
    <section className="mt-16"><h2 className="text-3xl font-semibold">Who buys lace wholesale from VELORACE</h2><ul className="mt-5 list-disc space-y-4 pl-6">{buyers.map(([name,body,href])=><li key={name}><Link className="font-semibold underline" href={href}>{name}</Link> — {body}</li>)}</ul></section>
    <section className="mt-16"><h2 className="text-3xl font-semibold">Lace wholesale FAQ</h2>{faqs.map(([q,a],i)=><article key={q} className="mt-6"><h3 className="text-xl font-semibold">{q}</h3><p className="mt-2 leading-7">{i===1?<>Yes. Our <Link className="underline" href="/lace-trim-by-the-yard-trial">lace trim by the yard trial</Link> is made for first orders — choose a design direction, confirm colors and quantity, and start with a trial before a bulk order.</>:a}</p></article>)}</section>
    <section className="mt-16 rounded-xl border p-7"><h2 className="text-3xl font-semibold">Get a wholesale lace quote</h2><p className="mt-3">Send reference + width + quantity → sample & quote via WhatsApp.</p><WhatsAppLink className="button button-whatsapp" message="Hello VELORACE LACE, I would like a wholesale lace quotation. I can send my design number or artwork, finished width, preferred colors, approximate quantity and unit, and destination." productCategory="Lace Wholesale" placement="lace_wholesale_footer">WhatsApp +86 157 6795 6637</WhatsAppLink><p className="mt-4">Browse our full catalog here: <a className="underline" href="https://ruiyuelai.x.yupoo.com" target="_blank" rel="noreferrer">ruiyuelai.x.yupoo.com</a></p></section>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@type":"FAQPage",mainEntity:faqs.map(([name,text])=>({"@type":"Question",name,acceptedAnswer:{"@type":"Answer",text}}))})}}/>
  </main>;
}
