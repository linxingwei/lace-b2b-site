import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { absoluteUrl, createPageMetadata, siteUrl } from "@/lib/seo";

const path = "/products/gold-floral-embroidered-lace-trim";
const productName = "Gold Floral Embroidered Lace Trim";
const description = "Gold-thread floral embroidery on soft mesh tulle — a wide, scalloped lace trim for bridal gowns, veils, lingerie and heirloom sewing. Made to order in custom colors and widths.";
const images = [
  ["/products/embroidered-lace/embroidered-lace-gold-floral.webp", "gold-thread floral embroidered lace trim"],
  ["/products/embroidered-lace/embroidered-lace-blush-floral.webp", "blush floral embroidered lace trim color reference"],
  ["/products/embroidered-lace/embroidered-lace-aqua-floral.webp", "aqua floral embroidered lace trim color reference"],
] as const;

const baseMetadata = createPageMetadata(productName, description, path, "/products/embroidered-lace/embroidered-lace-gold-floral.webp");
export const metadata = {
  ...baseMetadata,
  title: "Gold Floral Embroidered Lace Trim | VELORACE LACE",
  openGraph: { ...baseMetadata.openGraph, title: "Gold Floral Embroidered Lace Trim | VELORACE LACE" },
  twitter: { ...baseMetadata.twitter, title: "Gold Floral Embroidered Lace Trim | VELORACE LACE" },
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
          { "@type": "Question", name: "Can this trim be made in other colors?", acceptedAnswer: { "@type": "Answer", text: "Yes. Send your preferred colors or a reference image. We review the thread palette and construction, then prepare a design direction and physical sample for your approval." } },
          { "@type": "Question", name: "What widths are available?", acceptedAnswer: { "@type": "Answer", text: "Share the finished width you need and the intended application. We review the construction and confirm suitable options during the sampling process." } },
          { "@type": "Question", name: "Is it suitable for veils and bridal gowns?", acceptedAnswer: { "@type": "Answer", text: "It can be developed for bridal gowns and veils. Send a photo or design reference so we can review placement, base and edge construction before sampling." } },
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
        <div className="inner-hero-image"><Image src="/products/embroidered-lace/embroidered-lace-gold-floral.webp" alt="gold floral embroidered lace trim on soft mesh tulle" width={1200} height={1200} priority quality={80} sizes="(max-width: 900px) 100vw, 50vw" /></div>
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
          <details><summary>Can this trim be made in other colors?</summary><p>Yes. Send your preferred colors or a reference image. We review the thread palette and construction, then prepare a design direction and physical sample for your approval.</p></details>
          <details><summary>What widths are available?</summary><p>Share the finished width you need and the intended application. We review the construction and confirm suitable options during the sampling process.</p></details>
          <details><summary>Is it suitable for veils and bridal gowns?</summary><p>It can be developed for bridal gowns and veils. Send a photo or design reference so we can review placement, base and edge construction before sampling.</p></details>
        </div>
        <div className="catalog-link-wrap"><a className="button button-dark" href="https://wa.me/message/IXEEGXESENF6F1" target="_blank" rel="noreferrer">Ask about custom development <ArrowRight size={17} /></a></div>
      </section>
      <section className="section"><div className="related-links"><p>Related development pages:</p><a href="/embroidery-lace">Embroidery Lace</a> <a href="/custom-multicolor-embroidered-lace">Custom Multicolor Embroidered Lace</a> <a href="/eyelash-lace">Eyelash Lace</a></div></section>
    </main>
  );
}
