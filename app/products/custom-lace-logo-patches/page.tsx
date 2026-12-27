import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ClipboardCheck, Image as Photo, MessageCircle, PenTool, SwatchBook } from "lucide-react";
import WhatsAppLink from "@/components/WhatsAppLink";
import { absoluteUrl, siteName } from "@/lib/seo";
import styles from "./page.module.css";

const path = "/products/custom-lace-logo-patches";
const title = "Custom Lace Logo Patches & Embroidered Lettering Labels | VELORACE LACE";
const description = "Custom embroidered lace logo patches and lettering labels on soft lace mesh for inner neck labels, handmade tags, tote bags, hats and garment branding. Price, MOQ and lead time are confirmed per design.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: absoluteUrl(path) },
  openGraph: { title, description, url: absoluteUrl(path), siteName, type: "website" },
  twitter: { card: "summary", title, description },
};

const photos = [
  { src: `${path}/01-custom-lace-tags-main.jpg`, alt: "Custom lace tags with red embroidered custom lettering on white lace mesh", width: 1170, height: 1170 },
  { src: `${path}/02-embroidered-lace-logo-label.jpg`, alt: "Embroidered lace logo label with script lettering and floral lace border", width: 1170, height: 1170 },
  { src: `${path}/03-lace-inner-neck-label.jpg`, alt: "Custom lace inner neck label with red lettering on a cream T-shirt", width: 1170, height: 1170 },
  { src: `${path}/04-handmade-lace-tag.jpg`, alt: "White lace handmade tag with blue embroidered HANDMADE lettering", width: 1170, height: 1170 },
  { src: `${path}/05-lace-lettering-tags-fan.jpg`, alt: "Fan of white embroidered lace lettering tags with I love you text", width: 1170, height: 1170 },
  { src: `${path}/06-love-you-lace-patches.jpg`, alt: "Stack of white lace patches with red love you embroidery", width: 1170, height: 1170 },
  { src: `${path}/07-lace-patch-size-ruler.jpg`, alt: "Two embroidered lace lettering patches next to a ruler showing size", width: 1170, height: 1170 },
  { src: `${path}/08-lace-patches-on-tote-bag.jpg`, alt: "White tote bag with two embroidered lace love you patches", width: 1170, height: 1170 },
  { src: `${path}/09-lace-label-samples-frame.jpg`, alt: "Framed assortment of custom embroidered lace labels and tags", width: 800, height: 800 },
  { src: `${path}/10-lace-label-8x6cm-example.jpg`, alt: "Embroidered lace label example marked 8cm by 6cm", width: 1170, height: 1170 },
  { src: `${path}/11-lace-label-4-5x2-5cm-example.jpg`, alt: "Small embroidered lace label example marked 4.5cm by 2.5cm with cherry embroidery", width: 1170, height: 1170 },
  { src: `${path}/12-custom-lace-labels-bulk.jpg`, alt: "Bulk pile of custom embroidered lace labels with red lettering", width: 1024, height: 1024 },
];

const steps = [
  { icon: Photo, title: "Send your artwork", text: "Share your logo file, text or a reference photo, plus where the patch will be used." },
  { icon: PenTool, title: "Approve the mockup", text: "We confirm feasibility and prepare a mockup of your lettering or logo for review." },
  { icon: SwatchBook, title: "Confirm the details", text: "Size, backing and quantity are confirmed per style before production." },
  { icon: ClipboardCheck, title: "Place your order", text: "Confirm the design and quantity, then order against the approved mockup." },
];

const faqs = [
  {
    question: "Can you embroider my own logo or text on lace patches?",
    answer: "Yes — send your logo file, text or a reference photo, and we confirm feasibility and a mockup before production.",
  },
  {
    question: "What are these lace patches used for?",
    answer: "Inner neck labels, handmade tags, tote bags, hats and garment branding, as shown in the photos.",
  },
  {
    question: "What sizes are available?",
    answer: "Sizes are customized per design; the photos show examples (including about 8×6 cm and 4.5×2.5 cm styles).",
  },
  {
    question: "How are the patches attached?",
    answer: "Backing is confirmed per design before production.",
  },
  {
    question: "What is the MOQ and price?",
    answer: "Both are confirmed per design and quantity — message us on WhatsApp with your artwork for a quote.",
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

export default function CustomLaceLogoPatchesPage() {
  const [mainPhoto, ...galleryPhotos] = photos;
  return (
    <main className={styles.page}>
      <nav className={styles.crumbs} aria-label="Breadcrumb">
        <Link href="/">Home</Link><span aria-hidden="true">/</span>
        <Link href="/products">Products</Link><span aria-hidden="true">/</span>
        <span aria-current="page">Custom lace logo patches</span>
      </nav>
      <section className={styles.hero} aria-labelledby="custom-lace-logo-patches">
        <header>
          <p className="eyebrow"><span /> Custom development</p>
          <h1 id="custom-lace-logo-patches">Custom Lace Logo Patches</h1>
        </header>
        <figure>
          <div className={styles.detail}>
            <Image
              src={mainPhoto.src}
              alt={mainPhoto.alt}
              width={mainPhoto.width} height={mainPhoto.height} priority unoptimized
            />
          </div>
          <figcaption>Actual product photos.</figcaption>
        </figure>
        <div className={styles.brief}>
          <p>VELORACE LACE makes custom embroidered lace logo patches and lettering labels on soft lace mesh — for inner neck labels, handmade tags, tote bags, hats and garment branding. Send your logo, text or reference photo; we confirm the design, size, backing and quantity per style before production. Price, MOQ and lead time are confirmed per design.</p>
          <p>Sizes shown are examples; custom sizes confirmed per design. Backing is confirmed per design before production.</p>
          <WhatsAppLink
            className={styles.inquiry}
            placement="custom_lace_logo_patches_hero"
            productCategory="Custom Lace Logo Patches"
            message="Hello VELORACE LACE, I would like custom embroidered lace logo patches. I can send my logo, text or reference photo, preferred size and estimated quantity. Please advise on feasibility, backing, MOQ and price."
          >
            <MessageCircle size={19} aria-hidden="true" />
            <span>WhatsApp +86 157 6795 6637</span>
          </WhatsAppLink>
          <p className={styles.terms}>Price, MOQ and lead time are confirmed per design.</p>
        </div>
      </section>
      <section className={styles.gallery} aria-labelledby="patch-photos">
        <h2 id="patch-photos">Actual product photos</h2>
        <div className={styles.galleryGrid}>
          {galleryPhotos.map((photo) => (
            <a key={photo.src} href={photo.src} target="_blank" rel="noreferrer"
              aria-label={`View full-size photo: ${photo.alt}`}>
              <Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} unoptimized />
            </a>
          ))}
        </div>
      </section>
      <section className={styles.process} aria-labelledby="ordering">
        <h2 id="ordering">How to order</h2>
        <ol>
          {steps.map(({ icon: Icon, title: stepTitle, text }) => (
            <li key={stepTitle}>
              <Icon size={24} strokeWidth={1.5} aria-hidden="true" />
              <h3>{stepTitle}</h3>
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
          <p className={styles.related}>
            <Link href="/beaded-patches">Explore the beaded patch catalog →</Link>
            <Link href="/custom-embroidered-lace-trim">Custom embroidered lace trim →</Link>
          </p>
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c") }} />
    </main>
  );
}
