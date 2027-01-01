import SourcingReferenceGallery from "@/components/SourcingReferenceGallery";
import WhatsAppLink from "@/components/WhatsAppLink";
import Image from "next/image";
import { ArrowRight, BadgeCheck, Factory, Palette, Send, Truck } from "lucide-react";
import { mediaUrl } from "@/lib/media";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata(
  "Custom Multicolor Lace Design & OEM Development",
  "Develop custom multicolor embroidered lace from artwork, samples and tech packs. Review thread colors, motif, repeat, width, mesh base and sample construction with VELORACE LACE.",
  "/custom-design",
  mediaUrl("pastel-collection.jpg"),
);

const faqs = [
  {
    question: "What should I send to start a custom lace development?",
    answer: "Send a reference image, artwork, tech pack or physical sample, plus the intended application, approximate width, estimated quantity and destination country. If you have Pantone references or a colour swatch, include them so the palette can be reviewed before sampling."
  },
  {
    question: "Can you develop lace from a photo if I have no artwork file?",
    answer: "Yes. A clear photo of the lace, bow or garment you have in mind is enough to start. Tell us what to keep and what to change, and we will prepare a design mockup for your confirmation before sampling."
  },
  {
    question: "How are MOQ, price and lead time confirmed?",
    answer: "They depend on the design, width, construction and quantity, so they are confirmed per design after the mockup and sample review rather than quoted from a standard list. Send your reference and estimated quantity on WhatsApp and we will confirm the terms for that design."
  },
  {
    question: "Can I approve a physical sample before bulk production?",
    answer: "Yes. After the mockup is approved, a physical sample is made for you to check colours, texture and stitching. Bulk production only starts after you confirm the sample, and finished goods are photographed or filmed for your confirmation before shipping."
  }
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
};

export default function CustomDesignPage() {
  return (
    <main>
      <section className="inner-hero">
        <div className="inner-hero-copy">
          <nav className="breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><span aria-current="page">Custom Design</span></nav>
          <p className="eyebrow"><span /> OEM and custom embroidery development</p>
          <h1>Custom multicolor lace development<br /><em>from artwork to sample.</em></h1>
          <p>VELORACE LACE develops custom embroidered lace from photos, artwork, tech packs or physical samples for fashion brands, bridal studios and accessory makers. To request a design mockup, send your reference, intended use, width and estimated quantity via <WhatsAppLink className="font-semibold underline" message="Hello VELORACE LACE, I would like to develop custom lace. I can share my reference, intended use, width and estimated quantity." productCategory="Custom Design" placement="custom_design_intro">WhatsApp +86 157 6795 6637</WhatsAppLink>. MOQ, price and lead time are confirmed per design.</p>
          <p>Start with our <a href="/custom-multicolor-embroidered-lace">custom multicolor embroidered lace</a> trim specifications and sampling route.</p>
          <p>Browse <a href="/embroidery-lace">see embroidered lace styles</a> for motif and base directions.</p>
          <a className="button button-dark" href="/custom-multicolor-embroidered-lace">Send reference + width + quantity → sample & quote <ArrowRight size={17} /></a>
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

      <div className="section"><SourcingReferenceGallery id="custom-development-references" title="Compare motif, color and edge directions" description="A reference image can help define the shape and color of the embroidery before artwork and a physical sample are prepared." items={["coloredTrim", "multicolorTrim", "whiteTrim"]} /></div>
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

      <section className="custom-design-context" aria-labelledby="custom-design-faq">
        <div>
          <p className="eyebrow"><span /> Custom lace development</p>
          <h2 id="custom-design-faq">Frequently asked questions</h2>
        </div>
        <div>
          {faqs.map(({ question, answer }) => (
            <div key={question}>
              <h3 className="mb-2 text-lg font-semibold">{question}</h3>
              <p>{answer}</p>
            </div>
          ))}
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c") }} />
    </main>
  );
}
