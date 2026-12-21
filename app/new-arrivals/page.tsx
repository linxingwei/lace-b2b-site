import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { absoluteUrl, createPageMetadata } from "@/lib/seo";
import { newStyles, newStylesPath, newStyleQuote, newStylesFaq } from "@/lib/new-arrivals";
import styles from "./new-arrivals.module.css";

const title = "New Custom Embroidery & Decorative Applique Development";
const description = "Explore five B2B custom development directions for crystal beaded flowers, heart embroidered mesh trims, bridal rhinestone motifs, multicolor sequin florals and raised rose appliques.";
export const metadata = createPageMetadata(title, description, newStylesPath, newStyles[0].image);

export default function NewArrivalsPage() {
  const schema = [
    { "@context": "https://schema.org", "@type": "CollectionPage", name: title, description, url: absoluteUrl(newStylesPath), about: "Custom embroidery and decorative accessory development", mainEntity: { "@type": "ItemList", itemListElement: newStyles.map((item, i) => ({ "@type": "ListItem", position: i + 1, name: item.name, url: absoluteUrl(newStylesPath + "#" + item.slug) })) } },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: newStylesFaq.map(({q,a}) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }
  ];
  return <main className={styles.page}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    <section className={styles.hero}>
      <div className={styles.heroCopy}>
        <nav aria-label="Breadcrumb" className={styles.breadcrumb}><a href="/products">Products</a><span> / </span><span>New development styles</span></nav>
        <h1>New custom embroidery<br /><em>& decorative appliques.</em></h1>
        <p>Five design directions for fashion brands, bridal studios and accessory buyers. Start with your reference and develop the right motif, construction and finish together.</p>
        <a className="button button-dark" href="#styles">Explore development styles <ArrowRight size={16} /></a>
      </div>
      <figure className={styles.heroImage}><Image src={newStyles[0].image} alt={newStyles[0].alt} fill priority sizes="(max-width: 760px) 100vw, 43vw" /><figcaption>Existing collection reference · crystal-centre floral decoration</figcaption></figure>
    </section>
    <section id="styles" className={styles.section}>
      <div className={styles.sectionIntro}><h2>Choose a direction.</h2><p>Photography shows existing related reference styles, not exact new samples or ready stock. Final design, feasibility and commercial terms are subject to review.</p></div>
      <div className={styles.grid}>{newStyles.map(item => <article id={item.slug} className={styles.card} key={item.id}>
        <figure className={styles.figure}><div className={styles.photo}><Image src={item.image} alt={item.alt} fill sizes="(max-width: 680px) 100vw, (max-width: 1000px) 50vw, 33vw" /></div><figcaption>{item.caption}</figcaption></figure>
        <div className={styles.cardContent}><span className={styles.reference}>{item.id} · Custom development</span><h3>{item.name}</h3><p>{item.description}</p>
        <dl className={styles.details}><dt>Applications</dt><dd>{item.applications}</dd><dt>Tell us</dt><dd>{item.details}</dd></dl>
        <div className={styles.actions}><a className="button button-dark" data-product-category={item.category} data-cta-placement={"new_style_" + item.id} href={newStyleQuote(item.id)}>Request development quote <ArrowRight size={15} /></a><a className={styles.related} href={item.href}>Related collection <ArrowRight size={13} /></a></div></div>
      </article>)}</div>
    </section>
    <section className={styles.process}><div><h2>From reference to sample.</h2><p>Send your reference image or artwork and tell us what you are developing.</p></div><ol><li><strong>Share the brief</strong><span>Application, dimensions, color and estimated quantity</span></li><li><strong>Confirm feasibility</strong><span>Review construction, sampling and quotation</span></li><li><strong>Approve the sample</strong><span>Confirm your physical sample before bulk production</span></li></ol><a href="/custom-design" className="button button-outline">Custom development process <ArrowRight size={15} /></a></section>
    <section className={styles.faq}><h2>Questions about development</h2>{newStylesFaq.map(({q,a}) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</section>
    <section className={styles.bottom}><h2>Have a different design in mind?</h2><p>Send us your reference and let’s review the possibilities.</p><a className="button button-light" href="/contact">Send your requirement <ArrowRight size={17} /></a></section>
  </main>;
}
