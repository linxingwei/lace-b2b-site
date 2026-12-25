import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ClipboardCheck, Image as Photo, MessageCircle, PenTool, SwatchBook } from "lucide-react";
import WhatsAppLink from "@/components/WhatsAppLink";
import { absoluteUrl, siteName } from "@/lib/seo";
import { colorPhotos, floralColorCount, floralTrimImage, floralTrimPath as path, stockInquiry } from "@/lib/floral-trim";
import styles from "./page.module.css";

const title = "Multicolor Floral Embroidered Lace Trim | Custom Colors";
const description = `Explore ${floralColorCount} color options for embroidered polyester floral lace trim for hair bows, cuffs and hems. Check stock by shade or request a custom sample.`;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: absoluteUrl(path) },
  openGraph: { title, description, url: absoluteUrl(path), siteName, type: "website" },
  twitter: { card: "summary", title, description },
};

const steps = [
  { icon: Photo, title: "Send a reference", text: "Share a photo, your preferred colors and the width of the ribbon, cuff or hem." },
  { icon: PenTool, title: "Approve the mockup", text: "Check the flower size, spacing and color placement in the proposed design." },
  { icon: SwatchBook, title: "Approve the sample", text: "Check the physical trim against your ribbon or fabric for color, width and feel." },
  { icon: ClipboardCheck, title: "Place your order", text: "Confirm the quantity and destination, then order against the approved sample." },
];

const faqs = [
  {
    question: "Can I customize the colors and width of the trim?",
    answer: "Yes. Send a color swatch or reference image and your preferred finished width. We review the thread colors and flower spacing with you, then confirm the width and colors on the physical sample.",
  },
  {
    question: "How do I start a custom order?",
    answer: "Send a reference photo on WhatsApp and tell us where the trim will be used. Include the ribbon or garment width, preferred colors and estimated quantity so we can prepare a design mockup for review.",
  },
  {
    question: "How are MOQ and lead time confirmed?",
    answer: "We review the embroidery, finished width and requested quantity with you. MOQ and lead time are confirmed per design.",
  },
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

export default function FloralTrimPage() {
  return (
    <main className={styles.page}>
      <nav className={styles.crumbs} aria-label="Breadcrumb">
        <Link href="/">Home</Link><span aria-hidden="true">/</span>
        <Link href="/products">Products</Link><span aria-hidden="true">/</span>
        <span aria-current="page">Floral lace trim</span>
      </nav>
      <section className={styles.hero} aria-labelledby="floral-trim">
        <header>
          <p className="eyebrow"><span /> Ready stock inquiries &amp; custom development</p>
          <h1 id="floral-trim">Multicolor Floral Embroidered Lace Trim <em>| Custom Colors</em></h1>
        </header>
        <figure>
          <div className={styles.detail}>
            <Image
              src={floralTrimImage}
              alt="Teal and mint floral lace trim beside folded samples in pink, red, gold and other thread colors"
              width={960} height={668} priority unoptimized
            />
          </div>
          <div className={styles.swatches}>
            {colorPhotos.map(({ src, color }) => (
              <a key={src} href={src} target="_blank" rel="noreferrer"
                aria-label={`View full-size photo of ${color.toLowerCase()} floral lace trim in a new tab`}>
                <Image
                  src={src}
                  alt={`${color} embroidered flowers with a looped lace edge`}
                  width={1080} height={432} unoptimized
                />
                <span>{color}</span>
              </a>
            ))}
          </div>
          <figcaption>Actual product photos. Select a color to see the stitching up close.</figcaption>
        </figure>
        <div className={styles.brief}>
          <p>Choose a shade to match your ribbon or fabric. The embroidered flowers repeat along a narrow band with a looped edge.</p>
          <dl className={styles.specs} aria-label="Product details">
            <div><dt>Colors</dt><dd>{floralColorCount} color options for this floral pattern. Each trim is shown in a single shade.</dd></div>
            <div><dt>Material</dt><dd>Polyester</dd></div>
            <div><dt>Applications</dt><dd><Link href="/hair-bow-lace">Hair bows</Link>, childrenswear, sleeve cuffs and garment hems</dd></div>
            <div><dt>Ready stock</dt><dd>Availability depends on the shade and length you need. <Link href="/products#multicolor-lace-trim">Check individual colors</Link>.</dd></div>
          </dl>
          <p>Custom colors and width are confirmed per design. Review the mockup first. Bulk production starts only after you approve the physical sample.</p>
          <div className={styles.actions}>
            <WhatsAppLink
              className={styles.inquiry}
              placement="multicolor_floral_trim_stock"
              productCategory="Multicolor Lace Trim"
              message={stockInquiry()}
            >
              <MessageCircle size={18} aria-hidden="true" />
              Check stock on WhatsApp
            </WhatsAppLink>
            <WhatsAppLink
              className={styles.custom}
              placement="multicolor_floral_trim_hero"
              productCategory="Multicolor Floral Embroidered Lace Trim"
              message="Hello VELORACE LACE, I would like to develop multicolor floral embroidered lace trim. I can send my reference photo, intended use, preferred colors, width and estimated quantity. Please advise on the mockup and sample."
            >
              <span>Discuss custom colors</span>
            </WhatsAppLink>
          </div>
          <p className={styles.terms}>WhatsApp +86 157 6795 6637 · MOQ and lead time are confirmed per design.</p>
        </div>
      </section>
      <section className={styles.process} aria-labelledby="ordering">
        <h2 id="ordering">How to order custom trim</h2>
        <ol>
          {steps.map(({ icon: Icon, title, text }) => (
            <li key={title}>
              <Icon size={24} strokeWidth={1.5} aria-hidden="true" />
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </section>
      <section className={styles.faq} aria-labelledby="faq">
        <h2 id="faq">Frequently asked questions</h2>
        <div>
          {faqs.map(({ question, answer }) => (
            <article key={question}>
              <h3>{question}</h3>
              <p>{answer}</p>
            </article>
          ))}
          <Link href="/embroidery-lace">Explore more embroidered lace trims →</Link>
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c") }} />
    </main>
  );
}
