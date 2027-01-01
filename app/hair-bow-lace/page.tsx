import SpringHolidayLace from "@/components/SpringHolidayLace";
import SourcingReferenceGallery from "@/components/SourcingReferenceGallery";
import WhatsAppLink from "@/components/WhatsAppLink";
import ProductSpecifications from "@/components/ProductSpecifications";
import { HairBowBreadcrumb, HairBowCards, HairBowCTA, HairBowFAQ, HairBowQuoteLink } from "@/components/HairBowLace";
import { conceptNotice, hairBowDesigns, hairBowPath, hairBowUrl, orderingAnswer } from "@/lib/hair-bow-lace";
import { absoluteUrl, createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata(
  "Custom Multicolor Hair Bow Lace Trim | US Boutique Supply",
  "Explore 12 multicolor embroidered tulle lace concepts for US boutique hair bows. Develop custom seasonal motifs, thread colors, repeat and width for sampling.",
  hairBowPath,
);

const faq = [
  { q: "What is embroidered tulle lace trim for hair bows?", a: "VELORACE LACE hair bow lace is a collection of narrow embroidered tulle trim concepts for decorative ribbon overlays. The 12 designs cover Christmas, Halloween, school, cross and floral, ballet, teddy bear, bunny and cherry themes." },
  { q: "How is a hair bow lace overlay used?", a: "Place the lace over a coordinating ribbon, align the motifs with the intended loops, and test the center fold and attachment. Review the finished bow with a physical sample before making a production run." },
  { q: "Is this 1.5 inch lace ribbon?", a: "Approximately 1.5 inches (38.1 mm) is the requested development target. The final width, mesh, scalloped edge, repeat and fit on your ribbon are confirmed through sample review." },
  { q: "What can be customized?", a: "Share your thread colors, motif scale, repeat spacing, mesh base, edge finish and desired width. VELORACE LACE reviews feasibility for your boutique hair bow supplies program before confirming the sample specification." },
  { q: "Can you develop princess-gown embroidery from a reference image?", a: "Yes. A princess-gown or similar multicolor motif can be reviewed from a buyer reference image. For a hair-bow project, confirm the intended width, white or colored mesh/tulle base, thread-color direction and scalloped or decorative edge during sample development before bulk terms are finalized." },
  { q: "Can I compare pricing at different yard quantities?", a: "Yes. Buyers can request quotation review at planned quantities such as 50, 100, 200, 250, 500 and 1,000 yards. Final MOQ and unit pricing depend on the approved design, width, base, embroidery construction and production requirements, so they are confirmed after project review rather than assumed on the website." },
  { q: "Can I develop Christmas, Halloween or school-themed lace?", a: "Yes. Seasonal motif directions can be reviewed from buyer artwork or references. The palette, motif scale, repeat and width should be developed around the finished hair bow or accessory before sampling." },
  { q: "Can my boutique develop its own motif or exclusive colorway?", a: "Send your original artwork or a reference you are authorized to use. We can review motif, color, width and repeat options; any exclusivity, artwork rights and commercial terms must be agreed in writing before development." },
  { q: "How do I identify a specific design when requesting a quote?", a: "Each concept has a reference code from HB-01 to HB-12. Open the design page and use its WhatsApp or online quotation link to carry the code and name into your inquiry." },
  { q: "Are these finished products or real factory photos?", a: conceptNotice },
  { q: "How do I request a sample or place an order?", a: orderingAnswer + " Sample scope is agreed before development; a bulk order follows approval of the physical sample and written specification." },
  { q: "Who is this collection designed for in the United States?", a: "The collection is intended for US boutique hair bow brands, hair accessory designers, bow makers and wholesale bow supply buyers developing seasonal or evergreen collections. It is supplied as custom lace trim rather than finished retail hair bows." },
];

export default function HairBowCollection() {
  return <main className="bow-page">
    <HairBowBreadcrumb />
    <section className="bow-intro">
      <p className="eyebrow">VELORACE LACE · Multicolor embroidery for US boutique bow brands</p>
      <h1>Custom Multicolor Embroidered Lace Trim for Hair Bows</h1>
      <p>Hair bow lace is narrow, multicolor embroidered tulle trim that boutique bow makers and accessory brands layer over ribbon. To order a sample, send your HB design code or reference photo, ribbon width, preferred colors and estimated yardage via <WhatsAppLink className="font-semibold underline" message="Hello VELORACE LACE, I would like a hair bow lace sample. I can share an HB code or photo, ribbon width, colors and estimated yardage." productCategory="Hair Bow Lace" placement="hair_bow_collection_intro">WhatsApp +86 157 6795 6637</WhatsAppLink>. MOQ, price and lead time are confirmed per design.</p>
      <p className="bow-lead">Narrow embroidered tulle trim · 12 motif-led design concepts</p>
      <HairBowCTA placement="hair_bow_collection_hero" />
      <HairBowQuoteLink />
      <p className="bow-notice">{conceptNotice}</p>
    </section>
    <section className="bow-guide">
      <h2>Designed for the US boutique hair bow market</h2>
      <p>This B2B collection supports boutique bow brands, hair accessory designers, bow makers and wholesale supply buyers. Christmas, Halloween, back-to-school, ballet, faith, bunny, teddy bear and cherry concepts help buyers plan seasonal and evergreen releases for the US market.</p>
      <p>Product development uses inches and yards first for US buying conversations. Final production documents may also include millimeters and meters. Send the backing ribbon width, bow size and intended launch season so the motif repeat can be reviewed around the finished bow.</p>
      <p>Need a completely different palette or motif? Start with our <a href="/custom-multicolor-embroidered-lace"><strong>custom multicolor embroidered lace development</strong></a> page and send the reference image, target thread colors, width and application.</p>
      <p>For a floral overlay, explore our <a className="font-semibold underline" href="/products/multicolor-floral-embroidered-lace-trim">multicolor floral embroidered lace trim</a> and match the thread colors to your ribbon.</p>
    </section>
    <section className="bow-guide">
      <p className="eyebrow">Reference-image development</p>
      <h2>Develop princess-gown and multicolor lace trim for hair bows</h2>
      <p>If your reference shows multicolor princess dresses or other character-led motifs on white mesh or tulle, send the image for development review. We can discuss the motif scale, thread-color direction, white decorative or scalloped embroidery, finished width and how the repeat should sit on the completed bow.</p>
      <p>For a useful quotation, send your target width in inches, preferred colors, approximate order quantity in yards and delivery ZIP code. Buyers planning 50, 100, 200, 250, 500 or 1,000 yards can request quantity-based quotation review after the design and construction are defined.</p>
      <p>A physical sample can be developed before bulk production so you can review the mesh/tulle, embroidery definition, color balance, scalloped edge and finished-bow fit.</p>
      <HairBowCTA placement="hair_bow_princess_reference_section" />
    </section>
    <SpringHolidayLace />
    <SourcingReferenceGallery id="seasonal-sourcing-references" title="Valentine’s and Easter lace references for bow makers" description="Compare seasonal motif directions with finished bow overlay examples. Send the reference you prefer, with ribbon width, target colors and planned yardage." items={["valentine", "easter", "bows", "satinBows"]} />
    <section id="designs"><h2>Choose your hair bow lace design</h2><p>Use the HB reference code when requesting a sample or a quotation. Select a design to see its development details and dedicated inquiry links.</p><HairBowCards /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "ItemList", name: "VELORACE LACE hair bow lace design concepts", numberOfItems: hairBowDesigns.length, itemListElement: hairBowDesigns.map((design, i) => ({ "@type": "ListItem", position: i + 1, item: { "@type": "Thing", name: design.name, identifier: design.referenceId, url: absoluteUrl(hairBowUrl(design)) } })) }) }} /></section>
    <section className="bow-guide">
      <h2>Build a seasonal bow collection from custom embroidery</h2>
      <p>For holiday launches, develop the trim as a collection rather than as isolated motifs. A coordinated palette can connect Christmas, Halloween, back-to-school and Valentine&apos;s designs while each repeat remains recognizable on the finished bow.</p>
      <p>See the <a href="/seasonal-embroidered-lace-trim"><strong>seasonal multicolor embroidered lace trim</strong></a> sourcing page for theme, artwork, color, layout and physical-sample requirements.</p>
    </section>
    <ProductSpecifications variant="hairBow" whatsapp="https://wa.me/8615767956637?text=Hello%20VELORACE%20LACE%2C%20I%20would%20like%20to%20request%20a%20lace%20sample%20and%20quote." />
    <section className="bow-guide">
      <h2>From lace concept to a finished bow</h2>
      <ol>
        <li><strong>Define the fit.</strong> Send your ribbon width and intended bow size. A 1.5 inch target is a development request, not a measured guarantee.</li>
        <li><strong>Plan the overlay.</strong> Align the embroidered repeat with the loops; check what the center wrap will cover.</li>
        <li><strong>Review customization.</strong> Discuss thread colors, motif scale, mesh and edge finish. Confirm technical feasibility before sampling.</li>
        <li><strong>Approve a physical sample.</strong> Check hand feel, edge fit, motif visibility and your attachment method on the finished accessory.</li>
        <li><strong>Confirm the order.</strong> Agree the approved specification, order length and commercial terms before bulk production.</li>
      </ol>
      <p>{orderingAnswer}</p>
      <p>For a playful motif option, review the <a href="/hair-bow-lace/bunny-bow-heart-embroidered-lace-trim">bunny, bow and heart embroidered lace trim concept</a>. Explore our <a href="/custom-multicolor-embroidered-lace">multicolor embroidered lace development</a>, <a href="/seasonal-embroidered-lace-trim">seasonal embroidery development</a>, <a href="/custom-embroidered-lace-trim">custom embroidered lace trim development</a>, <a href="/kids-lace-trim">kids lace trims</a> and <a href="/custom-design">custom design process</a>.</p>
    </section>
    <HairBowFAQ items={faq} />
    <section className="bow-inquiry"><h2>Develop your next US boutique bow collection</h2><p>Send the HB reference codes or design names, requested colors, width in inches, length in yards and US delivery ZIP code.</p><HairBowCTA placement="hair_bow_collection_bottom" /><HairBowQuoteLink /></section>
  </main>;
}
