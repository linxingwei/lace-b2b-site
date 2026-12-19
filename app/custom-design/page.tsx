import Image from "next/image";
import { ArrowRight, BadgeCheck, Factory, Palette, Send, Truck } from "lucide-react";
import WhatsAppLink from "@/components/WhatsAppLink";
import { mediaUrl } from "@/lib/media";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata(
  "Custom Multicolor Lace Design & OEM Development",
  "Develop custom multicolor embroidered lace from artwork, samples and tech packs. Review thread colors, motif, repeat, width, mesh base and sample construction with VELORACE LACE.",
  "/custom-design",
  mediaUrl("pastel-collection.jpg"),
);

export default function CustomDesignPage() {
  return (
    <main>
      <section className="inner-hero">
        <div className="inner-hero-copy">
          <nav className="breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><span aria-current="page">Custom Design</span></nav>
          <p className="eyebrow"><span /> OEM and custom embroidery development</p>
          <h1>Custom multicolor lace development<br /><em>from artwork to sample.</em></h1>
          <p>VELORACE LACE is a B2B custom embroidery and decorative accessories supplier and development partner in Guangzhou, China. Send your sketch, reference photo, tech pack or physical sample. We review embroidery construction, motif size, thread colors, repeat, width, base material and embellishment requirements before sampling.</p>
          <p>For a product-specific brief, explore <a href="/custom-multicolor-embroidered-lace">multicolor embroidered lace trim</a>, <a href="/3d-flower-applique">3D flower appliques</a> or <a href="/beaded-patches">beaded decorative patches</a>.</p>
          <a className="button button-dark" href="/contact">Request custom design review <ArrowRight size={17} /></a>
        </div>
        <div className="inner-hero-image"><Image src={mediaUrl("pastel-collection.jpg")} alt="Multicolor custom embroidered lace and floral applique development references" width={1200} height={1200} priority sizes="(max-width: 900px) 100vw, 50vw" /></div>
      </section>

      <section className="section">
        <div className="section-heading centered-heading"><p className="eyebrow"><span /> Development workflow</p><h2>Define the design before bulk production.</h2></div>
        <div className="service-grid">
          <article><Send /><h3>Share the brief</h3><p>Send artwork or a reference plus application, quantity, target width and destination.</p></article>
          <article><Palette /><h3>Plan colors and construction</h3><p>Review thread colors, motif scale, repeat, base material and edge structure for the requested design.</p><p>See the <a href="/custom-multicolor-embroidered-lace">custom multicolor embroidered lace trim</a> page for Pantone references, base options and the full specification table.</p></article>
          <article><BadgeCheck /><h3>Approve the sample</h3><p>Review the physical sample and written specification before moving to bulk production.</p></article>
          <article><Factory /><h3>Confirm production</h3><p>Bulk production follows the approved construction and agreed commercial specification.</p></article>
          <article><Truck /><h3>Arrange shipment</h3><p>Confirm destination and shipping requirements when requesting the quotation.</p></article>
        </div>
      </section>

      <section className="custom-design-context" aria-labelledby="reference-development-title">
        <div><p className="eyebrow"><span /> From reference to sample</p><h2 id="reference-development-title">Can a supplier develop custom embroidery from a photo?</h2></div>
        <div>
          <p>VELORACE LACE reviews reference-led development requests for embroidered lace trims, floral appliques and decorative accessories. A photograph or sketch is a useful starting point, even when production artwork is not yet available. The design must be assessed before a sample or bulk order can be quoted.</p>
          <h3>What should a buyer send?</h3>
          <p>Include a clear front view, a close-up of the embroidery, a ruler or target dimensions, the intended garment or accessory, base fabric, color requirements, decoration preferences, trial quantity and destination. For a repeating trim, include the desired width and repeat length; for a single applique, specify the motif dimensions and placement.</p>
          <h3>How is the reference converted into a sample?</h3>
          <p>First review the motif, base material, stitch construction and feasibility. Agree on the design direction, artwork or digitizing requirements, sampling scope and quotation before proceeding. Confirm the physical sample for color, size, appearance and construction before bulk production. Exact reproduction from photographs alone cannot be guaranteed.</p>
          <h3>Can I reproduce vintage lace or develop an original motif?</h3>
          <p>Send the clearest available photographs and any dimensions, and tell us which design features must be retained. For original or exclusive motifs, share artwork you own or have permission to use. Exact reproduction, artwork rights and any exclusivity must be agreed for the project before development; a photo alone does not establish a production-ready pattern.</p>
          <h3>Can I request a small development order?</h3>
          <p>Send the desired sample and trial quantities. Minimum order quantity, development charges and timing depend on the construction and materials; confirm them for the specific design rather than assuming a universal minimum.</p>
          <p>Explore <a href="/embroidery-lace">embroidered lace</a>, <a href="/3d-flower-applique">floral appliques</a>, <a href="/beaded-patches">beaded decorative patches</a> and <a href="/lace-trim-by-the-yard-trial">trial-order lace trims</a> to compare available development routes.</p>
          <WhatsAppLink className="button button-whatsapp" productCategory="Custom Design" placement="custom_design_reference" message={"Hello VELORACE LACE, I would like to discuss a custom embroidery or decorative accessory project.\n\nI can send my reference image or artwork.\nIntended product/application: __\nSize or width: __\nColors and base material: __\nSample/trial quantity: __\nDelivery country or postcode: __\nPlease review feasibility, artwork/digitizing, sampling and quotation requirements."}>Send reference image on WhatsApp</WhatsAppLink>
          <p><a href="/contact">Prefer an online form? Send your project details here.</a></p>
        </div>
      </section>

      <section className="custom-design-context" aria-labelledby="multicolor-design-title">
        <div><p className="eyebrow"><span /> Core capability</p><h2 id="multicolor-design-title">Need several embroidery colors in one lace design?</h2></div>
        <div>
          <p>VELORACE LACE focuses on custom embroidered trims where color is part of the design rather than an afterthought. For seasonal motifs, children&apos;s accessories, fashion trims and branded patterns, send the artwork and intended palette so the embroidery direction can be reviewed for sampling.</p>
          <p>See our dedicated <a href="/custom-multicolor-embroidered-lace">custom multicolor embroidered lace trim</a> page for the information to include in a development brief, then explore <a href="/hair-bow-lace">multicolor hair bow lace concepts</a> for motif-led application ideas.</p>
        </div>
      </section>

      <section className="custom-design-context" aria-labelledby="custom-applique-brief-title">
        <div><p className="eyebrow"><span /> Applique development</p><h2 id="custom-applique-brief-title">Choose the construction before final artwork.</h2></div>
        <div>
          <p>If the reference uses raised petals, matched pairs or hand-applied decoration, review the <a href="/3d-flower-applique">3D flower applique buyer specifications</a> so the brief includes the fields needed for sampling and quotation review.</p>
          <p>Related pages: <a href="/custom-multicolor-embroidered-lace">custom multicolor embroidered lace trim</a> · <a href="/hair-bow-lace">multicolor hair bow lace concepts</a> · <a href="/3d-flower-applique">3D flower lace appliques</a> · <a href="/bridal-lace-applique">bridal lace applique wholesale</a>.</p>
          <p>If the construction is not yet decided, compare <a href="/blog/3d-lace-applique-vs-flat-embroidered-applique">3D lace applique vs flat embroidered applique</a> by weight, placement, sewing, care and repeatability before requesting samples.</p>
        </div>
      </section>
    </main>
  );
}
