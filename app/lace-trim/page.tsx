import SourcingReferenceGallery from "@/components/SourcingReferenceGallery";
import CategoryPage from "@/components/CategoryPage";
import { categoryBySlug } from "@/lib/site-data";
import { categoryMetadata } from "@/lib/seo";
import Link from "next/link";

const category = categoryBySlug["lace-trim"];
export const metadata = categoryMetadata(category);

const sourcing = [
  ["Application", "Tell us whether the trim is for garments, childrenswear, hair bows, bridal accessories or another finished product."],
  ["Width & repeat", "Share the target finished width, repeat and edge style if known. A reference photo and intended placement are enough to start a review."],
  ["Colors & construction", "Specify thread colors, base material such as mesh or tulle, and motif or decorative requirements."],
  ["Quantity & destination", "Share estimated yards or meters, destination country and whether you need a trial length or physical sample."],
] as const;

export default function Page() {
  return <CategoryPage category={category}>
    <div className="mx-auto max-w-6xl px-5"><SourcingReferenceGallery id="trim-sourcing-references" title="Decorative lace trim references" description="Compare different color palettes, cutwork, floral and fringe edge constructions. Share your preferred design and garment application to check availability or custom development." items={["coloredTrim", "multicolorTrim", "whiteTrim", "blackTrim"]} /><p style={{ marginBottom: "1.5rem" }}><Link className="text-link" href="/abaya-kaftan-lace-trim">Explore abaya and kaftan lace trim sourcing →</Link></p></div>
    <section className="mx-auto max-w-6xl px-5 py-10 md:py-14" aria-labelledby="lace-trim-buying-title">
      <h2 id="lace-trim-buying-title" className="text-3xl font-semibold">Choose your lace trim sourcing route</h2>
      <div className="mt-6 grid gap-5 md:grid-cols-2">
        <article className="rounded-2xl border border-neutral-200 p-6 md:p-8">
          <h3 className="text-2xl font-semibold">Wholesale lace trim</h3>
          <p className="mt-3 leading-7 text-neutral-700">Choose an embroidered trim direction from our product references. Share the required width, colors and order length for a bulk quotation. Quantity-based review is available at 100, 250, 500 and 1,000 yards once construction is defined.</p>
          <p className="mt-3 leading-7 text-neutral-700">Need to test the trim first? Review our <Link className="font-semibold underline" href="/lace-trim-by-the-yard-trial">lace trim by the yard trial</Link> options before committing to bulk.</p>
          <Link className="button button-dark mt-5" href="/contact?lace_trim=wholesale" data-product-category="Lace Trim" data-cta-placement="lace_trim_wholesale_card">Request bulk quote</Link>
        </article>
        <article className="rounded-2xl border border-neutral-200 p-6 md:p-8">
          <h3 className="text-2xl font-semibold">Custom lace trim development</h3>
          <p className="mt-3 leading-7 text-neutral-700">Send artwork, a reference photo, tech pack or physical sample. We review motif scale, width, repeat, base, edge and thread palette, then define the sample route for your approval before bulk production.</p>
          <p className="mt-3 leading-7 text-neutral-700">Explore the <Link className="font-semibold underline" href="/custom-design">custom design process</Link> or <Link className="font-semibold underline" href="/custom-multicolor-embroidered-lace">multicolor embroidery options</Link>. A reference can start a review even if you do not have a production-ready artwork file.</p>
          <Link className="button button-dark mt-5" href="/contact?lace_trim=custom" data-product-category="Lace Trim" data-cta-placement="lace_trim_custom_card">Start custom inquiry</Link>
        </article>
      </div>
      <div className="mt-7 rounded-2xl bg-neutral-100 p-6 md:p-8">
        <h2 className="text-2xl font-semibold">What to send for a lace trim quote</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {sourcing.map(([title, body]) => <article key={title} className="rounded-xl border border-neutral-200 bg-white p-4"><h3 className="font-semibold">{title}</h3><p className="mt-2 text-sm leading-6 text-neutral-700">{body}</p></article>)}
        </div>
        <p className="mt-4 leading-7 text-neutral-700">MOQ, sample cost, finished specifications, unit price and lead time are confirmed for each reviewed design. For specific applications, see <Link className="font-semibold underline" href="/hair-bow-lace">hair bow lace trim</Link> and <Link className="font-semibold underline" href="/bridal-lace">bridal lace</Link>. For fabrics, appliques and other B2B lace products, browse our <Link className="font-semibold underline" href="/lace-wholesale">complete wholesale lace range</Link>.</p>
      </div>
    </section>
  </CategoryPage>;
}
