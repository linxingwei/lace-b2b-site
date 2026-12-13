import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata("Patch Catalog | Sequin, Beaded & Embroidered Patches", "Browse hand-beaded sequin patches, embroidered patches and appliques for garments, bags, costumes and accessories. Custom colors and designs available for wholesale.", "/patch", "/products/patch/ocean-starfish-shell-beaded-patch/1.jpg");

export default function PatchCatalogPage() {
  return (
    <main>
      <section className="page-hero">
        <p className="eyebrow"><span /> Patch catalog</p>
        <h1>Sequin, beaded &amp; embroidered patches<br /><em>for wholesale development.</em></h1>
        <p>Hand-beaded sequin patches, embroidered appliques and decorative motifs for garments, bags, stage costumes and accessories. Send your reference or artwork for custom colors, sizes and designs.</p>
        <div className="hero-actions">
          <a className="button button-dark" href="https://wa.me/message/IXEEGXESENF6F1" target="_blank" rel="noreferrer">Ask on WhatsApp <ArrowRight size={17} /></a>
          <a className="text-link" href="https://ruiyuelai.x.yupoo.com" target="_blank" rel="noreferrer">Browse full catalog <ArrowRight size={15} /></a>
        </div>
      </section>
      <section className="section product-hub-group">
        <div className="section-heading split-heading"><div><p className="eyebrow"><span /> Best-selling styles</p><h2>Patch product references</h2></div><p>Open an individual product page to review the design. MOQ and price are confirmed per design and quantity.</p></div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
<a href="/products/black-sequin-flower-patch" className="overflow-hidden rounded-2xl border border-neutral-200 bg-white"><Image src="/products/patch/black-sequin-flower-patch/1.jpg" alt="black and grey sequin flower patches with bead tassels" width={900} height={900} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" /><div className="p-5"><h3 className="font-semibold">Black Sequin Flower Patch with Bead Tassels</h3><p className="text-sm text-neutral-600">Hand-beaded 3D sequin flower patches in black and grey with dangling bead tassels, for garments, shoes, bags and DIY decoration. Custom colors available.</p></div></a>
<a href="/products/bamboo-embroidered-patch" className="overflow-hidden rounded-2xl border border-neutral-200 bg-white"><Image src="/products/patch/bamboo-embroidered-patch/1.jpg" alt="green bamboo embroidered patch on white garment" width={900} height={900} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" /><div className="p-5"><h3 className="font-semibold">Bamboo Embroidered Patch</h3><p className="text-sm text-neutral-600">Large embroidered bamboo branch patch with adhesive backing, in green and blue colorways — for cheongsam, jackets and oriental-style garments. Approx. 22 x 15 cm.</p></div></a>
<a href="/products/colorful-sequin-flower-patch" className="overflow-hidden rounded-2xl border border-neutral-200 bg-white"><Image src="/products/patch/colorful-sequin-flower-patch/1.jpg" alt="colorful sequin flower patches on black background" width={900} height={900} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" /><div className="p-5"><h3 className="font-semibold">Colorful Sequin Flower Patch</h3><p className="text-sm text-neutral-600">Hand-beaded 3D sequin flower patches in assorted colors with rhinestone centers, for stage costumes, bags, socks and shoes. Custom colors available.</p></div></a>
<a href="/products/black-swan-sequin-patch" className="overflow-hidden rounded-2xl border border-neutral-200 bg-white"><Image src="/products/patch/black-swan-sequin-patch/1.jpg" alt="black sequin swan patches in hand" width={900} height={900} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" /><div className="p-5"><h3 className="font-semibold">Black Swan Sequin Patch</h3><p className="text-sm text-neutral-600">Hand-sewn black sequin swan patches with crystal accents, small size for garments, bags and DIY accessories. Custom colors available.</p></div></a>
<a href="/products/crystal-tassel-flower-patch" className="overflow-hidden rounded-2xl border border-neutral-200 bg-white"><Image src="/products/patch/crystal-tassel-flower-patch/1.jpg" alt="crystal tassel flower patches in assorted colors" width={900} height={900} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" /><div className="p-5"><h3 className="font-semibold">Crystal Tassel Flower Patch</h3><p className="text-sm text-neutral-600">Hand-beaded crystal tassel flower patches with dangling bead strands in assorted colors, for stage costumes, shoes, hats and accessories.</p></div></a>
<a href="/products/ocean-starfish-shell-beaded-patch" className="overflow-hidden rounded-2xl border border-neutral-200 bg-white"><Image src="/products/patch/ocean-starfish-shell-beaded-patch/1.jpg" alt="pearl beaded starfish shell and conch patches" width={900} height={900} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" /><div className="p-5"><h3 className="font-semibold">Ocean Starfish and Shell Beaded Patch</h3><p className="text-sm text-neutral-600">Hand-beaded ocean patches — starfish, scallop shell and conch in pearl and pastel beads — for garments, bags, hair accessories and summer collections.</p></div></a>
        </div>
      </section>
      <section className="final-cta"><p>Looking for a custom patch design?</p><h2>Send your reference and<br />let us develop it.</h2><a className="button button-light" href="/custom-design">Custom design <ArrowRight size={17} /></a></section>
    </main>
  );
}
