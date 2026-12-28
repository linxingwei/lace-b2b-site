import type { Metadata } from "next";
import Image from "next/image";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { notFound } from "next/navigation";
import Link from "next/link";
import WhatsAppLink from "@/components/WhatsAppLink";
import products from "@/lib/beaded-patches.json";
import { absoluteUrl } from "@/lib/seo";

const path = "/beaded-patches";
const title = "Wholesale Beaded Patches with Rope | VELORACE LACE";
const description = "Wholesale beaded patches with rope for gift shops, bag and accessory brands, and fashion buyers worldwide. Explore falcon, camel, floral and decorative motifs. Custom colors on request. Ask for samples.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: absoluteUrl(path), type: "website", images: [{ url: absoluteUrl("/products/beaded-patches/01.jpg"), alt: "Gold UAE emblem falcon beaded patch with rope" }] },
};

const buyers = [
  ["Gift & souvenir shops worldwide", "decorative motifs and hanging charms for souvenirs, seasonal gifts and curated gift collections."],
  ["Souvenir and themed gift collections", "falcon, camel, palm tree and UAE emblem motifs for destination-inspired and themed gifts."],
  ["Bag, shoe & accessory brands", "patches as ready-to-attach decoration on bags, shoes and garments."],
  ["Seasonal & occasion gifting", "gold and pearl-white motifs, Hamsa and evil eye charms for themed gift assortments."],
  ["Fashion boutiques", "crowns, unicorns and bows for girls' accessories and gift sets."],
] as const;

const steps = [
  "Choose a design from the list below, or send your reference artwork.",
  "Confirm colors and quantity — we confirm feasibility and price after review.",
  "Approve a physical sample before bulk production.",
  "Bulk order ships from China. For prices, minimum order quantities and lead times, message us on WhatsApp with the designs and quantities you need — we quote per design and quantity.",
] as const;

const faqs = [
  ["What are beaded patches with rope?", "Hand-finished patches made of beads and sequins, each with a hanging cord (approx. 14 cm). They hang on bags, garments, shoes and gifts, or sew on as decoration."],
  ["What sizes are beaded patches?", "Most designs in this collection are approx. 3.5–13.8 cm wide and 4–17.5 g; exact size and weight are listed per design above and are as annotated on the product photos — please confirm before ordering."],
  ["Which beaded patch styles are popular for gifts and accessories?", "Decorative animal, floral, symbol and charm motifs are common choices for gift and accessory collections. Explore falcons, camels, palm trees, Hamsa, evil eye, crowns and bows in this range; ask us about suitable designs for your buyers."],
  ["How do I get a price and MOQ?", "Select a design number or send reference artwork, quantity per design, preferred colors, size, backing or rope requirements and destination country. We confirm sample availability, unit weight, packing, MOQ, price and lead time after design review."],
  ["Can I request custom colors or designs?", "Send your reference artwork and the colors you need. We confirm design feasibility, sample timing and pricing after review."],
  ["How do I order or request samples?", "Message us on WhatsApp (+86 157 6795 6637) or use the contact form. We recommend approving a physical sample before a bulk order."],
] as const;

export default function BeadedPatchesPage() {
  // Do not publish a 29-card page with broken images. The collection becomes
  // available automatically after all original JPEGs are committed and deployed.
  if (!products.every((product) => existsSync(join(process.cwd(), "public", product.image)))) notFound();
  const url = absoluteUrl(path);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    mainEntity: faqs.map(([question, answer]) => ({
      "@type": "Question", name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };

  return (
    <main className="mx-auto max-w-7xl px-5 py-10 md:py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav className="mb-8 text-sm text-neutral-600" aria-label="Breadcrumb"><Link href="/">Home</Link> / <Link href="/products">Products</Link> / Beaded Patches</nav>
      <header className="max-w-5xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-amber-700">Wholesale gift and fashion accessories · Worldwide buyers</p>
        <h1 className="mt-4 text-4xl font-semibold leading-tight md:text-6xl">Beaded Patches with Rope — Wholesale for Gift & Fashion Buyers</h1>
        <p className="mt-6 text-lg leading-8">VELORACE LACE supplies wholesale beaded patches with rope for gift shops, bag and accessory brands, and fashion buyers worldwide. Each patch is hand-finished with beads and sequins and comes with a hanging cord (approx. 14 cm), ready to hang on bags, garments, shoes and gifts.</p>
        <p className="mt-4 leading-8">This collection features 29 decorative designs, including falcons, the UAE emblem, camels, palm trees, Hamsa and evil eye motifs, crowns and bows. Explore them for souvenirs, fashion accessories and occasion gifting.</p>
        <p className="mt-4 leading-8">For prices and minimum order quantities, message us on WhatsApp (+86 157 6795 6637) — we quote per design and quantity.</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link href="/contact" className="rounded-full bg-neutral-900 px-6 py-3 font-semibold text-white">Request samples &amp; quote</Link>
          <WhatsAppLink className="rounded-full border border-neutral-300 px-6 py-3 font-semibold" productCategory="Beaded Patches" placement="beaded_collection_hero" message="Hello VELORACE LACE, I would like a wholesale beaded patch quote. I can send my design numbers, quantities and destination.">WhatsApp inquiry</WhatsAppLink>
        </div>
      </header>

      <section className="mt-16">
        <h2 className="text-3xl font-semibold">Who buys these beaded patches?</h2>
        <ul className="mt-6 grid gap-4 md:grid-cols-2">
          {buyers.map(([name, detail]) => <li key={name} className="rounded-2xl border border-neutral-200 p-5"><strong>{name}</strong> — {detail}</li>)}
        </ul>
      </section>

      <section className="mt-16">
        <h2 className="text-3xl font-semibold">How ordering works</h2>
        <ol className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => <li key={step} className="rounded-2xl bg-neutral-100 p-6"><span className="text-2xl font-bold text-amber-800">{String(index + 1).padStart(2, "0")}</span><p className="mt-3 leading-7">{step}</p></li>)}
        </ol>
      </section>

      <section className="mt-16 max-w-5xl" aria-labelledby="beaded-quote-guide">
        <h2 id="beaded-quote-guide" className="text-3xl font-semibold">How to request a wholesale beaded patch quote</h2>
        <p className="mt-4 leading-7">Select a design number or send your own reference artwork. Include quantity per design, preferred colors, finished dimensions, backing or hanging cord requirements, and destination country. If freight cost matters, ask us to confirm unit weight and packing before arranging shipment.</p>
        <p className="mt-3 leading-7">Sample availability, MOQ, pricing and lead time are confirmed after reviewing the selected design and order requirements. For a new motif, see our <Link className="font-semibold underline" href="/custom-design">custom design and sampling process</Link>.</p>
      </section>

      <section className="mt-16" aria-labelledby="beaded-collection-title">
        <h2 id="beaded-collection-title" className="text-3xl font-semibold">29 Beaded Patch Designs with Rope</h2>
        <p className="mt-4 max-w-5xl leading-7 text-neutral-700">Sizes and weights shown are approximate, where available. Please confirm exact size, unit weight and cord length before ordering. Choose a design below to send its number directly in your sample or wholesale inquiry.</p>
        <p className="mt-5 rounded-xl border border-amber-300 bg-amber-50 px-5 py-4 text-base font-semibold text-neutral-900">Looking for more bestselling styles? Contact us on <a href="https://wa.me/8615767956637" target="_blank" rel="noreferrer" className="text-amber-900 underline underline-offset-4">WhatsApp (+86 157 6795 6637)</a> to explore additional designs.</p>
        <p className="mt-2 text-sm text-neutral-600">Original design numbers #1–#29 are preserved, including #7 White Dove. Original RYL photo watermarks are retained.</p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <article id={`design-${product.number}`} key={product.number} className="flex flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white">
              <div className="relative aspect-square bg-neutral-100">
                <Image src={product.image} alt={`${product.name} with hanging cord, Design #${product.number}`} quality={90} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-contain" />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-amber-800">Design #{product.number}</p>
                <h3 className="mt-2 text-xl font-semibold">{product.name}</h3>
                <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-3 gap-y-2 text-sm">
                  <dt className="font-semibold">Color</dt><dd>{product.color}</dd>
                  <dt className="font-semibold">Size</dt><dd>{product.size}</dd>
                  <dt className="font-semibold">Weight</dt><dd>{product.weight}</dd>
                </dl>
                <p className="mt-4 flex-1 text-sm leading-7 text-neutral-700">{product.description}</p>
                {product.number === 19 && <Link href="/products/evil-eye-beaded-patch" className="mt-4 font-semibold underline underline-offset-4">Evil Eye Beaded Patch</Link>}
                <Link href={`/contact?beaded_patch=${product.number}`} data-product-category="Beaded Patches" data-cta-placement="beaded_product_card_form" data-design-reference={`BP-${product.number}`} className="mt-5 block rounded-full bg-neutral-900 px-4 py-3 text-center text-sm font-semibold text-white">Request samples &amp; quote</Link>
                <WhatsAppLink className="mt-3 block rounded-full border border-neutral-300 px-4 py-3 text-center text-sm font-semibold text-neutral-900" productCategory="Beaded Patches" placement="beaded_product_card_whatsapp" data-design-reference={`BP-${product.number}`} message={`Hello VELORACE LACE, please quote beaded patch Design #${product.number} (${product.name}). Please confirm sample availability, MOQ, unit weight, and bulk pricing. I can provide quantity and destination.`}>Ask about Design #{product.number} on WhatsApp</WhatsAppLink>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-16 max-w-5xl">
        <h2 className="text-3xl font-semibold">Frequently asked questions</h2>
        <div className="mt-6 space-y-5">{faqs.map(([question, answer]) => <article key={question} className="border-b border-neutral-200 pb-5"><h3 className="text-lg font-semibold">{question}</h3><p className="mt-2 leading-7 text-neutral-700">{answer}</p></article>)}</div>
      </section>

      <section className="mt-16 rounded-2xl bg-neutral-100 p-7 md:p-10">
        <h2 className="text-3xl font-semibold">Related product collections and custom development</h2>
        <div className="mt-6 flex flex-wrap gap-x-7 gap-y-4">
          <Link className="font-semibold underline" href="/embroidery-lace">Embroidery Lace</Link>
          <Link className="font-semibold underline" href="/3d-flower-applique">3D Flower Applique</Link>
          <Link className="font-semibold underline" href="/custom-design">Custom Design</Link>
          <Link className="font-semibold underline" href="/contact">Request samples &amp; quote</Link>
        </div>
      </section>
    </main>
  );
}
