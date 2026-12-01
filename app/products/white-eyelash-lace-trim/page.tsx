import { ArrowRight, BadgeCheck } from "lucide-react";
import Image from "next/image";
import { absoluteUrl, createPageMetadata, siteUrl } from "@/lib/seo";

const path = "/products/white-eyelash-lace-trim";
const productName = "White Eyelash Lace Trim";
const description = "White eyelash lace trim with floral motifs on soft mesh tulle — a wide, scalloped lace edge for bridal gowns, veils, lingerie, sleepwear and Lolita skirts. Made to order in custom colors and widths.";
const whiteImages = [
  ["/products/eyelash-lace-trim/white-eyelash-lace-trim-01.webp", "white eyelash lace trim, full-width floral scalloped design"],
  ["/products/eyelash-lace-trim/white-eyelash-lace-trim-02.webp", "white floral eyelash lace trim detail"],
  ["/products/eyelash-lace-trim/white-eyelash-lace-trim-03.webp", "white eyelash lace trim displayed on a garment form"],
  ["/products/eyelash-lace-trim/white-eyelash-lace-trim-04.webp", "white floral eyelash lace trim close-up"],
] as const;
const blackImages = [
  ["/products/eyelash-lace-trim/white-eyelash-lace-trim-05.webp", "black floral eyelash lace trim"],
  ["/products/eyelash-lace-trim/white-eyelash-lace-trim-06.webp", "black eyelash lace trim detail"],
  ["/products/eyelash-lace-trim/white-eyelash-lace-trim-07.webp", "black floral eyelash lace trim on mesh"],
  ["/products/eyelash-lace-trim/white-eyelash-lace-trim-08.webp", "black scalloped eyelash lace trim close-up"],
  ["/products/eyelash-lace-trim/white-eyelash-lace-trim-09.webp", "black floral eyelash lace trim reference"],
] as const;

export const metadata = createPageMetadata(
  "White Eyelash Lace Trim | VELORACE LACE",
  description,
  path,
  whiteImages[0][0],
);

export default function WhiteEyelashLaceTrimPage() {
  const url = absoluteUrl(path);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
          { "@type": "ListItem", position: 2, name: "Products", item: `${siteUrl}/products` },
          { "@type": "ListItem", position: 3, name: "Eyelash Lace", item: `${siteUrl}/eyelash-lace` },
          { "@type": "ListItem", position: 4, name: productName, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "What widths is this trim available in?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "The listed width options are 28–29.5 cm and 17 cm. Final dimensions are confirmed against the selected design and sample.",
            },
          },
          {
            "@type": "Question",
            name: "What colors can I order?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "The photographed color options are natural white and black. Share your preferred color reference if you would like to discuss a custom color.",
            },
          },
          {
            "@type": "Question",
            name: "What is this trim used for?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "This floral scalloped eyelash lace trim is suitable for bridal gowns, veils, lingerie, sleepwear and Lolita skirts. Send your application and reference so the construction can be reviewed for sampling.",
            },
          },
        ],
      },
    ],
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="inner-hero product-detail-hero">
        <div className="inner-hero-copy">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <a href="/">Home</a><span>/</span><a href="/products">Products</a><span>/</span><a href="/eyelash-lace">Eyelash Lace</a><span>/</span><span>{productName}</span>
          </nav>
          <p className="eyebrow"><span /> VELORACE LACE</p>
          <h1>{productName}</h1>
          <p>{description}</p>
          <div className="hero-actions">
            <a className="button button-dark" href="https://wa.me/message/IXEEGXESENF6F1" target="_blank" rel="noreferrer">Ask on WhatsApp <ArrowRight size={17} /></a>
            <a className="text-link" href="https://ruiyuelai.x.yupoo.com" target="_blank" rel="noreferrer">Browse full catalog <ArrowRight size={15} /></a>
          </div>
        </div>
        <div className="inner-hero-image">
          <Image src={whiteImages[0][0]} alt={whiteImages[0][1]} width={800} height={800} priority unoptimized sizes="(max-width: 900px) 100vw, 50vw" />
        </div>
      </section>

      <section className="section category-detail">
        <div className="section-heading split-heading">
          <div><p className="eyebrow"><span /> Product details</p><h2>Prepared for wholesale development.</h2></div>
          <p>Representative options from the range. Final dimensions, colors, base material and MOQ are confirmed during sampling.</p>
        </div>
        <div className="category-detail-grid">
          <div>
            <h3>Specifications</h3>
            <p><BadgeCheck size={17} /> Material: nylon</p>
            <p><BadgeCheck size={17} /> Widths: 28–29.5 cm and 17 cm</p>
            <p><BadgeCheck size={17} /> Colors: natural white and black</p>
            <p><BadgeCheck size={17} /> Sold by the piece, 3 yards per piece</p>
          </div>
          <div>
            <h3>Applications</h3>
            <p><BadgeCheck size={17} /> Bridal gowns and veils</p>
            <p><BadgeCheck size={17} /> Lingerie and sleepwear</p>
            <p><BadgeCheck size={17} /> Lolita skirts and fashion details</p>
          </div>
          <div className="detail-cta">
            <span>Custom development</span><h3>Discuss your color, width and application.</h3>
            <a className="button button-gold" href="https://wa.me/message/IXEEGXESENF6F1" target="_blank" rel="noreferrer">Ask on WhatsApp <ArrowRight size={17} /></a>
          </div>
        </div>
      </section>

      <section className="section collection-gallery-section">
        <div className="section-heading split-heading">
          <div><p className="eyebrow"><span /> White color references</p><h2>Color and motif references.</h2></div>
          <p>White eyelash lace trim references. Images are shown from the original product photographs.</p>
        </div>
        <h3>Natural white</h3>
        <div className="collection-gallery">
          {whiteImages.map(([image, alt]) => <figure key={image}><Image src={image} alt={alt} width={800} height={800} unoptimized sizes="(max-width: 700px) 50vw, 400px" /></figure>)}
        </div>
        <h3>Black</h3>
        <div className="collection-gallery">
          {blackImages.map(([image, alt]) => <figure key={image}><Image src={image} alt={alt} width={800} height={800} unoptimized sizes="(max-width: 700px) 50vw, 400px" /></figure>)}
        </div>
        <div className="catalog-link-wrap">
          <a className="button button-dark" href="https://ruiyuelai.x.yupoo.com" target="_blank" rel="noreferrer">You can browse our full catalog here <ArrowRight size={17} /></a>
        </div>
      </section>

      <section className="section faq-section">
        <div className="section-heading"><p className="eyebrow"><span /> Buyer questions</p><h2>Frequently asked questions.</h2></div>
        <div className="faq-list">
          <details><summary>What widths is this trim available in?</summary><p>The listed width options are 28–29.5 cm and 17 cm. Final dimensions are confirmed against the selected design and sample.</p></details>
          <details><summary>What colors can I order?</summary><p>The photographed color options are natural white and black. Share your preferred color reference if you would like to discuss a custom color.</p></details>
          <details><summary>What is this trim used for?</summary><p>This floral scalloped eyelash lace trim is suitable for bridal gowns, veils, lingerie, sleepwear and Lolita skirts. Send your application and reference so the construction can be reviewed for sampling.</p></details>
        </div>
        <div className="catalog-link-wrap"><a className="button button-dark" href="https://wa.me/message/IXEEGXESENF6F1" target="_blank" rel="noreferrer">Ask about custom development <ArrowRight size={17} /></a></div>
      </section>

      <section className="section">
        <div className="related-links">
          <p>Related development pages:</p>
          <a href="/eyelash-lace">Eyelash Lace</a>
          <a href="/embroidery-lace">Embroidery Lace</a>
          <a href="/custom-multicolor-embroidered-lace">Custom Multicolor Embroidered Lace</a>
          <a href="/bridal-lace-applique">Bridal Lace Applique</a>
        </div>
      </section>
    </main>
  );
}
