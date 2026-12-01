import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { absoluteUrl, createPageMetadata, siteUrl } from "@/lib/seo";

const path = "/products/pink-3d-beaded-floral-applique";
const productName = "Pink 3D Beaded Floral Lace Applique";
const description = "Layered pink floral motifs with beading and sequins — a hand-finished 3D applique for dance costumes, bridal gowns and flower-girl dresses. Made to order in custom colors and sizes.";
const images = [
  ["/products/3d-rose-applique/25-pink-gold-beaded-floral-pair.webp", "pink and gold beaded floral applique pair"],
  ["/products/3d-rose-applique/26-pink-beaded-mermaid-fishtail.webp", "pink beaded mermaid fishtail applique"],
] as const;

const baseMetadata = createPageMetadata(productName, description, path, "/products/3d-rose-applique/25-pink-gold-beaded-floral-pair.webp");
export const metadata = {
  ...baseMetadata,
  title: "Pink 3D Beaded Floral Lace Applique | VELORACE LACE",
  openGraph: { ...baseMetadata.openGraph, title: "Pink 3D Beaded Floral Lace Applique | VELORACE LACE" },
  twitter: { ...baseMetadata.twitter, title: "Pink 3D Beaded Floral Lace Applique | VELORACE LACE" },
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
          { "@type": "ListItem", position: 2, name: "Products", item: `${siteUrl}/products` },
          { "@type": "ListItem", position: 3, name: productName, item: url }
        ]
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          { "@type": "Question", name: "Is this applique suitable for dance costumes?", acceptedAnswer: { "@type": "Answer", text: "It can be developed for dance costumes. Share the garment reference, placement and preferred colors so we can review the construction and prepare a physical sample for approval." } },
          { "@type": "Question", name: "Can I order it in other colors?", acceptedAnswer: { "@type": "Answer", text: "Yes. Send your color references or artwork. We review the color direction and motif construction, then prepare a sample for your confirmation." } },
          { "@type": "Question", name: "How do I start a custom order?", acceptedAnswer: { "@type": "Answer", text: "Send a photo, artwork or sketch with your preferred colors and intended application. We review the design, prepare a mockup where needed, and develop a physical sample for approval." } },
        ]
      }
    ]
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="inner-hero product-detail-hero">
        <div className="inner-hero-copy">
          <nav className="breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><a href="/products">Products</a><span>/</span><span>{productName}</span></nav>
          <p className="eyebrow"><span /> VELORACE LACE</p>
          <h1>{productName}</h1>
          <p>{description}</p>
          <div className="hero-actions">
            <a className="button button-dark" href="https://wa.me/message/IXEEGXESENF6F1" target="_blank" rel="noreferrer">Ask on WhatsApp <ArrowRight size={17} /></a>
            <a className="text-link" href="https://ruiyuelai.x.yupoo.com" target="_blank" rel="noreferrer">Browse full catalog <ArrowRight size={15} /></a>
          </div>
        </div>
        <div className="inner-hero-image"><Image src="/products/3d-rose-applique/25-pink-gold-beaded-floral-pair.webp" alt="pink and gold 3D beaded floral lace applique pair" width={1200} height={1200} priority quality={80} sizes="(max-width: 900px) 100vw, 50vw" /></div>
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
          <details><summary>Is this applique suitable for dance costumes?</summary><p>It can be developed for dance costumes. Share the garment reference, placement and preferred colors so we can review the construction and prepare a physical sample for approval.</p></details>
          <details><summary>Can I order it in other colors?</summary><p>Yes. Send your color references or artwork. We review the color direction and motif construction, then prepare a sample for your confirmation.</p></details>
          <details><summary>How do I start a custom order?</summary><p>Send a photo, artwork or sketch with your preferred colors and intended application. We review the design, prepare a mockup where needed, and develop a physical sample for approval.</p></details>
        </div>
        <div className="catalog-link-wrap"><a className="button button-dark" href="https://wa.me/message/IXEEGXESENF6F1" target="_blank" rel="noreferrer">Ask about custom development <ArrowRight size={17} /></a></div>
      </section>
      <section className="section"><div className="related-links"><p>Related development pages:</p><a href="/3d-flower-applique">3D Flower Applique</a> <a href="/bridal-lace-applique">Bridal Lace Applique</a> <a href="/custom-multicolor-embroidered-lace">Custom Multicolor Embroidered Lace</a></div></section>
    </main>
  );
}
