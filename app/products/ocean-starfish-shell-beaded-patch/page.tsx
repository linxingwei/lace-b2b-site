import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { absoluteUrl, createPageMetadata, siteUrl } from "@/lib/seo";

const path = "/products/ocean-starfish-shell-beaded-patch";
const productName = "Ocean Starfish and Shell Beaded Patch";
const description = "Hand-beaded ocean patches — starfish, scallop shell and conch in pearl and pastel beads — for garments, bags, hair accessories and summer collections.";
const images = [
  ["/products/patch/ocean-starfish-shell-beaded-patch/1.jpg", "pearl beaded starfish shell and conch patches"],
  ["/products/patch/ocean-starfish-shell-beaded-patch/2.jpg", "pearl beaded starfish patch in hand"],
  ["/products/patch/ocean-starfish-shell-beaded-patch/3.jpg", "blue and white pearl scallop shell patch"],
  ["/products/patch/ocean-starfish-shell-beaded-patch/4.jpg", "pearl beaded conch shell patch"]
] as const;

const baseMetadata = createPageMetadata(productName, description, path, "/products/patch/ocean-starfish-shell-beaded-patch/1.jpg");
export const metadata = {
  ...baseMetadata,
  title: "Ocean Starfish and Shell Beaded Patch",
  openGraph: { ...baseMetadata.openGraph, title: "Ocean Starfish and Shell Beaded Patch | VELORACE LACE" },
  twitter: { ...baseMetadata.twitter, title: "Ocean Starfish and Shell Beaded Patch | VELORACE LACE" },
};

export default function ProductPage() {
  const url = absoluteUrl(path);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
          { "@type": "ListItem", position: 2, name: "Patch", item: `${siteUrl}/patch` },
          { "@type": "ListItem", position: 3, name: productName, item: url }
        ]
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          { "@type": "Question", name: "Can I order custom colors or sizes?", acceptedAnswer: { "@type": "Answer", text: "Yes. Send your preferred colors, size and intended application. We review the motif and construction, then prepare a sample for approval before bulk order." } },
          { "@type": "Question", name: "What is the MOQ and price?", acceptedAnswer: { "@type": "Answer", text: "MOQ and price are confirmed per design, size and quantity. Send your inquiry on WhatsApp with the style and estimated quantity for a quote." } },
          { "@type": "Question", name: "How is the patch attached?", acceptedAnswer: { "@type": "Answer", text: "Share your base material and placement so we can confirm the attachment method during sampling." } },
        ]
      }
    ]
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="inner-hero product-detail-hero">
        <div className="inner-hero-copy">
          <nav className="breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><a href="/patch">Patch</a><span>/</span><span>{productName}</span></nav>
          <p className="eyebrow"><span /> VELORACE LACE</p>
          <h1>{productName}</h1>
          <p>{description}</p>
          <div className="hero-actions">
            <a className="button button-dark" href="https://wa.me/message/IXEEGXESENF6F1" target="_blank" rel="noreferrer">Ask on WhatsApp <ArrowRight size={17} /></a>
            <a className="text-link" href="https://ruiyuelai.x.yupoo.com" target="_blank" rel="noreferrer">Browse full catalog <ArrowRight size={15} /></a>
          </div>
        </div>
        <div className="inner-hero-image"><Image src="/products/patch/ocean-starfish-shell-beaded-patch/1.jpg" alt="pearl beaded starfish shell and conch patches" width={1200} height={1200} priority quality={80} sizes="(max-width: 900px) 100vw, 50vw" /></div>
      </section>

      <section className="section category-detail">
        <div className="section-heading split-heading"><div><p className="eyebrow"><span /> Product details</p><h2>Prepared for wholesale development.</h2></div><p>Representative options from the range. Final dimensions, colors, base material and MOQ are confirmed during sampling.</p></div>
        <div className="category-detail-grid">
          <div><h3>Development</h3><p>Share your reference, preferred colors and intended application.</p><p>Construction and material options are reviewed for your design.</p></div>
          <div><h3>Applications</h3><p>Developed for the garment, accessory or collection you have in mind.</p><p>Color and motif references can be discussed during sampling.</p></div>
          <div className="detail-cta"><span>Custom development</span><h3>Discuss your design and application.</h3><a className="button button-gold" href="https://wa.me/message/IXEEGXESENF6F1" target="_blank" rel="noreferrer">Ask on WhatsApp <ArrowRight size={17} /></a></div>
        </div>
      </section>

      <section className="section collection-gallery-section">
        <div className="section-heading split-heading"><div><p className="eyebrow"><span /> Available direction</p><h2>Color and motif references.</h2></div><p>These are representative product photographs. Final dimensions, colors and construction are confirmed during sampling.</p></div>
        <div className="collection-gallery">{images.map(([image, alt]) => <figure key={image}><Image src={image} alt={alt} width={1200} height={1200} quality={80} sizes="(max-width: 700px) 50vw, 33vw" /></figure>)}</div>
        <div className="catalog-link-wrap"><a className="button button-dark" href="https://ruiyuelai.x.yupoo.com" target="_blank" rel="noreferrer">You can browse our full catalog here <ArrowRight size={17} /></a></div>
      </section>

      <section className="section faq-section">
        <div className="section-heading"><p className="eyebrow"><span /> Buyer questions</p><h2>Frequently asked questions.</h2></div>
        <div className="faq-list">
          <details><summary>Can I order custom colors or sizes?</summary><p>Yes. Send your preferred colors, size and intended application. We review the motif and construction, then prepare a sample for approval before bulk order.</p></details>
          <details><summary>What is the MOQ and price?</summary><p>MOQ and price are confirmed per design, size and quantity. Send your inquiry on WhatsApp with the style and estimated quantity for a quote.</p></details>
          <details><summary>How is the patch attached?</summary><p>Share your base material and placement so we can confirm the attachment method during sampling.</p></details>
        </div>
        <div className="catalog-link-wrap"><a className="button button-dark" href="https://wa.me/message/IXEEGXESENF6F1" target="_blank" rel="noreferrer">Ask about custom development <ArrowRight size={17} /></a></div>
      </section>
      <section className="section"><div className="related-links"><p>Related development pages:</p><a href="/patch">Patch Catalog</a> <a href="/beaded-patches">Beaded Patches</a></div></section>
    </main>
  );
}
