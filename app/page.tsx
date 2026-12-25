import { FeaturedHairBowLace } from "@/components/HairBowLace";
import Image from "next/image";
import { ArrowRight, BadgeCheck, Boxes, Factory, Globe2, Lightbulb, MessageCircle, PenTool, PackageCheck, Palette, SearchCheck, Sparkles, SwatchBook, Truck } from "lucide-react";
import QuoteForm from "@/components/QuoteForm";
import WhatsAppLink from "@/components/WhatsAppLink";
import { floralTrimImage } from "@/lib/floral-trim";
import styles from "./page.module.css";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata(
  "Wholesale Lace Supplier | Embroidered Lace & Lace Trim | VELORACE LACE",
  "Wholesale lace supplier for embroidered lace, lace trim and custom multicolor embroidery — develop from your artwork for fashion, childrenswear and bridal.",
  "/",
  "/images/about/about-hero.webp",
);

const homeOrganization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://www.veloracelace.com/#organization",
  name: "VELORACE LACE",
  url: "https://www.veloracelace.com",
  description: "VELORACE LACE is a Guangzhou, China based supplier of custom embroidered lace and lace trim for B2B buyers, including hair bow and children's boutique brands, bridal designers and veil makers, fashion brands and apparel manufacturers, and lace and fabric wholesalers. Core categories: multicolor custom embroidered lace trim, hair bow lace, bridal lace, 3D flower appliques and beaded patches. Custom development starts from a reference image, artwork, tech pack or physical sample; a design mockup is confirmed before sampling, and bulk production starts only after the buyer approves a physical sample.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Guangzhou",
    addressCountry: "CN"
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+86 157 6795 6637",
    contactType: "sales",
    availableLanguage: ["en", "zh"]
  },
  knowsAbout: [
    "custom embroidered lace trim",
    "multicolor embroidered lace",
    "hair bow lace",
    "bridal lace",
    "3D flower appliques",
    "beaded patches",
    "lace wholesale"
  ],
  sameAs: [
    "https://www.instagram.com/trimlace_supplier/",
    "https://www.facebook.com/profile.php?id=61597376076086"
  ]
};

const homeWhatsAppMessage = "Hello VELORACE LACE, I need custom embroidered lace. I can send my reference image, preferred colors and approximate quantity. Please help me check the sample and quotation options.";
const trends = [
  { name: "Custom Multicolor Embroidery", type: "Core capability", href: "/custom-multicolor-embroidered-lace", image: "/products/embroidered-lace/embroidered-lace-butterfly.webp", alt: "custom multicolor embroidered lace trim with colorful thread motifs" },
  { name: "3D Floral Appliqué", type: "Dimensional", href: "/3d-flower-applique", image: "/products/home-ranges/3d-floral.webp", alt: "3D floral lace applique from China for bridal and couture development" },
  { name: "Beaded & Pearl Motif", type: "Hand-finished", href: "/bridal-lace", image: "/products/home-ranges/bead-rhinestone.webp", alt: "wholesale beaded bridal lace and pearl embroidery motif" },
  { name: "Embroidery Appliqué", type: "Couture", href: "/embroidery-lace", image: "/products/home-ranges/embroidery-appliques.webp", alt: "custom embroidered lace applique supplier China" },
  { name: "Butterfly Mesh Lace", type: "Multicolor", href: "/custom-multicolor-embroidered-lace", image: "/products/embroidered-lace/embroidered-lace-butterfly.webp", alt: "pastel multicolor butterfly embroidered mesh lace" },
  { name: "Gold Floral Lace", type: "Metallic", href: "/embroidery-lace", image: "/products/embroidered-lace/embroidered-lace-gold-floral.webp", alt: "gold floral embroidered lace trim" },
  { name: "Aqua Floral Lace", type: "Color trend", href: "/embroidery-lace", image: "/products/embroidered-lace/embroidered-lace-aqua-floral.webp", alt: "aqua floral embroidered lace trim" },
  { name: "Blush Floral Lace", type: "Fashion color", href: "/embroidery-lace", image: "/products/embroidered-lace/embroidered-lace-blush-floral.webp", alt: "blush pink floral embroidered lace" },
] as const;
const manufacturingProcess = [["01","Requirement Review",SearchCheck,"Application, colors, dimensions, quantity and target finish are confirmed."],["02","Motif & Color Plan",Palette,"Thread palette, base, motif scale, repeat and embroidery construction are reviewed."],["03","Sample Development",Sparkles,"After mockup approval, we make a physical sample for you to check."],["04","Production",Factory,"Bulk production starts only after you approve the physical sample."],["05","Quality Inspection",PackageCheck,"Workmanship, color, dimensions and decorative details are reviewed."],["06","Packing & Delivery",Truck,"Export packing and international shipping are coordinated for the destination."]] as const;
const applications = [
  {
    title: "Hair Bow Lace",
    href: "/hair-bow-lace",
    image: "/products/hair-bow-lace/cherry-bow-heart-embroidered-lace-trim.webp",
    alt: "Hair bow lace design concept with embroidered cherries, bows and hearts",
    text: "Match motif size to ribbon width so the design stays visible when you fold each bow.",
    action: "Browse bow designs",
  },
  {
    title: "Abaya Lace Trim",
    href: "/lace-trim#abaya-lace-trim",
    image: "/products/embroidered-lace/embroidered-lace-gold-floral.webp",
    alt: "Gold floral embroidery on dark mesh with a scalloped edge",
    text: "Compare borders for cuffs, hems and front openings, then plan the repeat around each edge.",
    action: "See the abaya trim guide",
  },
  {
    title: "Multicolor Lace Trim",
    href: "/products#multicolor-lace-trim",
    image: floralTrimImage,
    alt: "Embroidered flower trim samples in teal, mint, pink and other colors",
    text: "Choose a shade for a floral border or send your own palette for custom embroidery.",
    action: "Check ready stock by color",
  },
] as const;
const advantages = [
  { icon:Palette,title:"Multicolor Embroidery",text:"Develop coordinated thread palettes instead of being limited to white or single-color lace." },
  { icon:Lightbulb,title:"Custom Motif Development",text:"Develop motifs, dimensions, repeats and edge layouts from reference images or artwork." },
  { icon:Boxes,title:"Flexible Development",text:"Sampling and order solutions are reviewed according to design complexity and production method." },
  { icon:SwatchBook,title:"Seasonal & Fashion Focus",text:"Suitable for hair bows, childrenswear, seasonal collections, fashion trims and bridal applications." },
  { icon:BadgeCheck,title:"Sample Approval",text:"Color balance, stitch definition, motif scale and construction can be checked before bulk production." },
  { icon:Globe2,title:"International Service",text:"Responsive export communication, packing coordination and worldwide delivery options." },
];

export default function Home() { return <main>
<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homeOrganization).replace(/</g, "\\u003c") }} />
<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"Can one design use several colors?","acceptedAnswer":{"@type":"Answer","text":"Yes. Send the desired palette or reference. The practical thread-color count and stitch plan are reviewed during development."}},{"@type":"Question","name":"Can you develop from my picture?","acceptedAnswer":{"@type":"Answer","text":"Send artwork, a product photo or concept together with the target application, width and approximate motif size."}},{"@type":"Question","name":"What is the MOQ?","acceptedAnswer":{"@type":"Answer","text":"MOQ varies by design, construction and production method. We confirm it after reviewing the actual project rather than publishing an unsupported generic number."}},{"@type":"Question","name":"Can I approve a sample first?","acceptedAnswer":{"@type":"Answer","text":"Yes. We make a physical sample after you approve the design mockup. Check the color balance, stitching, motif size and feel. Bulk production starts only after you approve the sample."}},{"@type":"Question","name":"Are you a wholesale lace supplier?","acceptedAnswer":{"@type":"Answer","text":"Yes. VELORACE LACE is a wholesale lace supplier for embroidered lace and lace trim, serving fashion brands, garment buyers, childrenswear, bridal and accessories buyers worldwide. We develop custom designs from artwork or reference images."}},{"@type":"Question","name":"What is the minimum order quantity for wholesale lace?","acceptedAnswer":{"@type":"Answer","text":"The minimum order quantity is reviewed by design and process — send your reference image, preferred colors and approximate quantity, and we will confirm the workable quantity for your design. Trial orders by the yard are available on our lace trim trial page."}},{"@type":"Question","name":"Can I order lace trim by the yard for a trial?","acceptedAnswer":{"@type":"Answer","text":"Yes. Our lace trim by the yard trial is made for first orders — choose a design, confirm colors and quantity, and start with a trial before a bulk order."}},{"@type":"Question","name":"Where can I buy lace wholesale from China?","acceptedAnswer":{"@type":"Answer","text":"From a Guangzhou supplier coordinating embroidery production. See our lace wholesale page for the range, the ordering process and the trial-by-the-yard route, or send your artwork on WhatsApp +86 157 6795 6637 for a quotation."}},{"@type":"Question","name":"What embroidery machines does VELORACE use?","acceptedAnswer":{"@type":"Answer","text":"Our factory runs computerized multi-head embroidery machines, including Japanese Tajima machines. They embroider lace trim, appliques, patches and custom motifs in any colour."}}]})}} />
<section className="loti-hero home-b2b-hero" id="home"><Image className="loti-hero-background" src="/images/about/about-hero.webp" alt="custom multicolor embroidered lace trim supplier China" width={1100} height={1100} priority sizes="100vw" /><span className="loti-hero-overlay" /><div className="loti-hero-content"><p className="loti-kicker">Wholesale Lace Supplier · Embroidered Lace · Lace Trim</p><h1>Wholesale Lace Supplier — Embroidered Lace &amp; Lace Trim for Global B2B Buyers</h1><p>VELORACE LACE supplies and develops embroidered lace and lace trim for fashion brands, garment buyers, childrenswear, bridal and accessories. Custom multicolor embroidery is a core capability: send artwork or a reference image to develop thread colors, motif scale, width, repeat, base and edge construction.</p><div className="hero-actions"><WhatsAppLink className="button button-whatsapp" message={homeWhatsAppMessage} productCategory="Custom Multicolor Embroidered Lace" placement="homepage_hero_primary">Send your design on WhatsApp <ArrowRight size={17} /></WhatsAppLink><a className="button button-outline" href="/custom-multicolor-embroidered-lace">Explore multicolor customization <ArrowRight size={15} /></a></div><p className="whatsapp-cta-note">Start with a reference image + preferred colors + approximate quantity → discuss sample & quote.</p></div></section>
<section className={styles.trust} aria-label="How we handle your inquiry">
  <a href="/custom-design">
    <PenTool aria-hidden="true" />
    <span><strong>Custom development</strong>Send your reference and approve the design mockup before sampling.</span>
  </a>
  <a href="/custom-design#custom-design-faq">
    <SwatchBook aria-hidden="true" />
    <span><strong>Physical sample approval</strong>Bulk production starts only after you approve the colors, width and stitching on a sample.</span>
  </a>
  <WhatsAppLink
    message={homeWhatsAppMessage}
    placement="homepage_sourcing_support"
    productCategory="Custom Multicolor Embroidered Lace"
  >
    <MessageCircle aria-hidden="true" />
    <span><strong>WhatsApp support</strong>Share a photo and quantity. We’ll reply on WhatsApp with color and sampling options.</span>
  </WhatsAppLink>
</section>
<section className={styles.shop} id="applications" aria-labelledby="application-title">
  <p className="eyebrow"><span /> Lace sourcing</p>
  <h2 id="application-title">Shop by Application</h2>
  <div className={styles.grid}>
    {applications.map((item) => (
      <a className={styles.choice} href={item.href} key={item.href}>
        <div className={styles.photo}>
          <Image src={item.image} alt={item.alt} fill unoptimized={item.image === floralTrimImage}
            sizes="(max-width: 720px) 90vw, (max-width: 1440px) 29vw, 405px" />
        </div>
        <h3>{item.title}</h3>
        <p>{item.text}</p>
        <span>{item.action} <ArrowRight size={16} aria-hidden="true" /></span>
      </a>
    ))}
  </div>
  <nav className={styles.more} aria-label="More lace applications">
    <a href="/embroidery-lace">Fashion apparel</a>
    <a href="/bridal-lace">Bridal &amp; wedding</a>
    <a href="/kids-lace-trim">Children’s clothing</a>
    <a href="/beaded-patches">Accessories &amp; crafts</a>
  </nav>
</section>
<section className="loti-section"><div className="loti-section-head"><div><p className="loti-kicker">Lace products &amp; capabilities</p><h2>Embroidered lace and lace trim, with multicolor customization.</h2></div><p>Browse lace directions or start from your own artwork. We review the embroidery construction, colors, dimensions and application for development.</p></div><div className="loti-trend-grid">{trends.map((item,index)=><a href={item.href} className="loti-trend-card" key={`${item.name}-${index}`}><Image src={item.image} alt={item.alt} width={900} height={900} sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw" /><span>{String(index+1).padStart(2,"0")}</span><small>{item.type}</small><h3>{item.name}</h3></a>)}</div></section>
<section className="loti-split"><div className="loti-split-copy"><p className="loti-kicker">Custom lace supply capability</p><h2>One contact from color idea to embroidered sample.</h2><p>We coordinate suitable embroidery and lace production resources according to each design, color palette, technique and order requirement. Buyers receive one clear point of contact from reference review through sampling and delivery.</p><ul><li>Multicolor thread and motif development</li><li>Width, repeat and edge construction review</li><li>Physical sample approval before bulk</li><li>Export packing and logistics support</li></ul><p className="detail-note">Production arrangements vary by product, construction and order.</p><a className="text-link" href="/custom-multicolor-embroidered-lace">See multicolor embroidery capability <ArrowRight size={15} /></a></div><div className="loti-split-media"><Image src={"/products/home-ranges/embroidery-appliques.webp"} alt="embroidery inspection finishing and lace material workflow" width={1100} height={1100} sizes="(max-width: 900px) 100vw, 50vw" /></div></section>
<section className="loti-section loti-process"><div className="loti-section-head"><div><p className="loti-kicker">Custom development process</p><h2>From reference image to approved embroidery.</h2></div><p>A clear approval workflow helps protect color, motif scale, construction and repeat-order consistency.</p></div><div className="loti-process-grid">{manufacturingProcess.map(([num,title,Icon,text])=><article key={title}><span>{num}</span><Icon size={26}/><h3>{title}</h3><p>{text}</p></article>)}</div></section>
<section className="loti-section" id="factory-equipment"><div className="loti-section-head"><div><h2>Embroidered on Japanese Tajima machines, in our own factory.</h2></div><p>Every VELORACE lace trim is embroidered in our own factory on computerized multi-head embroidery machines — including Japanese Tajima machines. What you see in the video is our own machine, embroidering custom patches.</p></div><div className="grid gap-6 md:grid-cols-2"><figure className="min-w-0"><video controls muted loop playsInline preload="metadata" className="block h-auto w-full rounded-xl max-sm:mx-auto max-sm:max-w-[320px]" aria-label="Tajima multi-head embroidery machine" src="/videos/tajima-machine.mp4" poster="/videos/tajima-machine-poster.jpg" /><figcaption className="mt-2 text-sm">Our Tajima multi-head machine, embroidering custom patches.</figcaption></figure><div><ul className="list-disc space-y-3 pl-6"><li>Multi-head computerized embroidery — consistent stitching, order after order</li><li>Lace trim on mesh and tulle — our core product, in any colour</li><li>Appliques and patches — 3D floral appliques, beaded patches, badge-style patches</li><li>Custom motifs in any colour — from your artwork or a reference photo</li></ul></div></div><p className="mt-6"><a className="text-link" href="/custom-multicolor-embroidered-lace">See how a custom order works →</a></p></section>
<FeaturedHairBowLace />
<section className="loti-split loti-split-reverse"><div className="loti-split-media"><Image src={"/products/3d-rose-applique/black-3d-flower-applique.webp"} alt="custom embroidered lace development reference" width={1200} height={1200} sizes="(max-width: 900px) 100vw, 50vw" /></div><div className="loti-split-copy"><p className="loti-kicker">Multicolor custom development</p><h2>Turn your color palette and motif into embroidered lace.</h2><p>Send artwork, a product photo or physical sample. We help evaluate the practical construction and develop thread colors, motif scale, width, repeat, base and decorative finish for your application.</p><ul><li>Multiple thread colors in one motif</li><li>Motif scale and repeat adjustment</li><li>Pantone or swatch-based color discussion</li><li>Physical sample approval before production</li></ul><WhatsAppLink className="button button-dark" message={homeWhatsAppMessage} productCategory="Custom Multicolor Embroidered Lace" placement="homepage_custom_development">Discuss your design <ArrowRight size={16}/></WhatsAppLink></div></section>
<section className="loti-section" id="wholesale-lace-supply"><div className="loti-section-head"><div><p className="loti-kicker">Wholesale lace supply</p><h2>Wholesale Lace Supply for Brands &amp; Garment Buyers</h2></div><p>As a lace wholesale supplier, VELORACE LACE develops and supplies embroidered lace and lace trim for fashion brands, garment buyers, childrenswear, bridal and accessories. Send a reference image or artwork to develop thread colors, motif scale, width, repeat, base and edge construction for your application.</p></div><div className="loti-split-copy"><ul><li>Custom development from artwork or reference images</li><li>Flexible MOQ reviewed by design and process</li><li>Physical sample approval before bulk production</li><li>Export packing and worldwide shipping support</li></ul><p>Explore <a className="text-link" href="/custom-multicolor-embroidered-lace">custom multicolor embroidered lace</a> and <a className="text-link" href="/bridal-lace-applique">bridal lace applique wholesale</a> for your next collection.</p><p>Browse our <a className="text-link" href="/lace-wholesale">lace wholesale</a> range — custom embroidered lace trim and fabric, trial by the yard, samples before bulk.</p><div className="hero-actions"><a className="button button-dark" href="/contact">Request samples &amp; quote <ArrowRight size={16}/></a><WhatsAppLink className="button button-whatsapp" message={homeWhatsAppMessage} productCategory="Custom Multicolor Embroidered Lace" placement="homepage_wholesale_supply">Discuss your design on WhatsApp <ArrowRight size={16}/></WhatsAppLink></div></div></section>
<section className="loti-section"><div className="loti-section-head"><div><p className="loti-kicker">Why VELORACE</p><h2>A focused partner for custom colorful embroidery.</h2></div><p>Practical development support for buyers who need distinctive multicolor lace rather than only standard catalog designs.</p></div><div className="loti-advantage-grid">{advantages.map(({icon:Icon,title,text})=><article key={title}><Icon size={25}/><h3>{title}</h3><p>{text}</p></article>)}</div><div className="loti-about-link"><a className="text-link" href="/about">About VELORACE LACE <ArrowRight size={15}/></a></div></section>
<section className="loti-section home-faq"><div className="loti-section-head"><div><p className="loti-kicker">Buyer answers</p><h2>What to send before developing multicolor embroidered lace.</h2></div><p>A reference image is the best starting point. We confirm the practical development route after reviewing colors, motif, construction, dimensions, quantity and application.</p></div><div className="home-faq-grid"><article><h3>Can one design use several colors?</h3><p>Yes. Send the desired palette or reference. The practical thread-color count and stitch plan are reviewed during development.</p></article><article><h3>Can you develop from my picture?</h3><p>Send artwork, a product photo or concept together with the target application, width and approximate motif size.</p></article><article><h3>What is the MOQ?</h3><p>MOQ varies by design, construction and production method. We confirm it after reviewing the actual project rather than publishing an unsupported generic number.</p></article><article><h3>Can I approve a sample first?</h3><p>Yes. We make a physical sample after you approve the design mockup. Check the color balance, stitching, motif size and feel. Bulk production starts only after you approve the sample.</p></article><article><h3>Are you a wholesale lace supplier?</h3><p>Yes. VELORACE LACE is a wholesale lace supplier for embroidered lace and lace trim, serving fashion brands, garment buyers, childrenswear, bridal and accessories buyers worldwide. We develop custom designs from artwork or reference images.</p></article><article><h3>What is the minimum order quantity for wholesale lace?</h3><p>The minimum order quantity is reviewed by design and process — send your reference image, preferred colors and approximate quantity, and we will confirm the workable quantity for your design. Trial orders by the yard are available on our <a className="text-link" href="/lace-trim-by-the-yard-trial">lace trim trial page</a>.</p></article><article><h3>Can I order lace trim by the yard for a trial?</h3><p>Yes. Our <a className="text-link" href="/lace-trim-by-the-yard-trial">lace trim by the yard trial</a> is made for first orders — choose a design, confirm colors and quantity, and start with a trial before a bulk order.</p></article><article><h3>Where can I buy lace wholesale from China?</h3><p>From a Guangzhou supplier coordinating embroidery production. See our <a className="text-link" href="/lace-wholesale">lace wholesale</a> page for the range, the ordering process and the trial-by-the-yard route, or send your artwork on WhatsApp +86 157 6795 6637 for a quotation.</p></article><article><h3>What embroidery machines does VELORACE use?</h3><p>Our factory runs computerized multi-head embroidery machines, including Japanese Tajima machines. They embroider lace trim, appliques, patches and custom motifs in any colour.</p></article></div></section>
<section id="contact" className="loti-quote"><div><p className="loti-kicker">Custom embroidery inquiry</p><h2>Send your colors &amp; motif.<br/>Develop the lace.</h2><p>Start with your reference image, preferred colors and approximate quantity. We can then review the application, technical details, sample route and quotation.</p><ul><li>Multicolor embroidered lace trim</li><li>Custom development from artwork or reference images</li><li>Sample review before bulk production</li></ul></div><QuoteForm /></section>
</main>; }
