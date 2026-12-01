import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { absoluteUrl, createPageMetadata, siteUrl } from "@/lib/seo";

const path = "/products/evil-eye-beaded-patch";
const productName = "Evil Eye Beaded Patch";
const description = "Round hand-beaded evil eye patches in gold and blue pearl, with rope loop — for garments, costumes, bags and dancewear. Made to order in custom colors and sizes.";
const images = [
  ["/products/beaded-patches/19.jpg", "round gold evil eye beaded patch"],
  ["/products/beaded-patches/20.jpg", "round blue pearl evil eye beaded patch"],
  ["/products/beaded-patches/17.jpg", "blue Hamsa patch with evil eye"],
  ["/products/beaded-patches/18.jpg", "black Hamsa patch with evil eye"],
] as const;

const baseMetadata = createPageMetadata(productName, description, path, "/products/beaded-patches/19.jpg");
export const metadata = {
  ...baseMetadata,
  title: "Evil Eye Beaded Patch | VELORACE LACE",
  openGraph: { ...baseMetadata.openGraph, title: "Evil Eye Beaded Patch | VELORACE LACE" },
  twitter: { ...baseMetadata.twitter, title: "Evil Eye Beaded Patch | VELORACE LACE" },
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
          { "@type": "Question", name: "What colors are available?", acceptedAnswer: { "@type": "Answer", text: "The gallery shows gold and blue pearl directions, alongside related blue and black evil eye references. Send your preferred color or a reference image for review and sampling." } },
          { "@type": "Question", name: "Can I order a custom evil eye design?", acceptedAnswer: { "@type": "Answer", text: "Yes. Send your artwork or reference image with the colors and intended application. We review the motif and construction, then prepare a sample for approval." } },
          { "@type": "Question", name: "What can the patch be sewn onto?", acceptedAnswer: { "@type": "Answer", text: "It can be considered for garments, costumes, bags and dancewear. Share the base material and placement so we can review the attachment and construction before sampling." } },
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
        <div className="inner-hero-image"><Image src="/products/beaded-patches/19.jpg" alt="round gold evil eye beaded patch with rope loop" width={1200} height={1200} priority quality={80} sizes="(max-width: 900px) 100vw, 50vw" /></div>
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
          <details><summary>What colors are available?</summary><p>The gallery shows gold and blue pearl directions, alongside related blue and black evil eye references. Send your preferred color or a reference image for review and sampling.</p></details>
          <details><summary>Can I order a custom evil eye design?</summary><p>Yes. Send your artwork or reference image with the colors and intended application. We review the motif and construction, then prepare a sample for approval.</p></details>
          <details><summary>What can the patch be sewn onto?</summary><p>It can be considered for garments, costumes, bags and dancewear. Share the base material and placement so we can review the attachment and construction before sampling.</p></details>
        </div>
        <div className="catalog-link-wrap"><a className="button button-dark" href="https://wa.me/message/IXEEGXESENF6F1" target="_blank" rel="noreferrer">Ask about custom development <ArrowRight size={17} /></a></div>
      </section>
      <section className="section"><div className="related-links"><p>Related development pages:</p><a href="/beaded-patches">Beaded Patches</a> <a href="/custom-multicolor-embroidered-lace">Custom Multicolor Embroidered Lace</a></div></section>
    </main>
  );
}
