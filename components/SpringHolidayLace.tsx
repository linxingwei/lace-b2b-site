import Image from "next/image";
import Link from "next/link";
import { spring2027Articles } from "@/lib/spring-2027-articles";

const collections = [
  {
    "slug": "valentines-day-hair-bow-embroidered-lace-trim",
    "title": "Valentine’s Day",
    "date": "February 14, 2027",
    "codes": "VD-01 – VD-04",
    "motifs": "Hearts, bows, cherries and rosebuds"
  },
  {
    "slug": "st-patricks-day-hair-bow-embroidered-lace-trim",
    "title": "St. Patrick’s Day",
    "date": "March 17, 2027",
    "codes": "SP-01 – SP-04",
    "motifs": "Shamrocks, rainbows, gold-colored circles and clovers"
  },
  {
    "slug": "easter-hair-bow-embroidered-lace-trim",
    "title": "Easter",
    "date": "March 28, 2027",
    "codes": "EA-01 – EA-06",
    "motifs": "Bunnies, eggs, carrots, chicks and daisies"
  }
];

export default function SpringHolidayLace() {
  return <section className="mx-auto max-w-6xl px-5 py-10" aria-labelledby="spring-holiday-designs">
    <h2 id="spring-holiday-designs" className="text-3xl font-semibold">2027 Spring Holiday Hair Bow Lace Concepts</h2>
    <p className="mt-4 max-w-4xl leading-7 text-neutral-700">Explore 14 narrow multicolor embroidered tulle designs for US boutique bow makers. These are AI-generated design concepts, not physical samples or stock. Choose a design code, then request development review for your ribbon width, color palette and order quantity.</p>
    <div className="mt-7 grid gap-6 md:grid-cols-3">{collections.map((item) => {
      const article = spring2027Articles.find((entry) => entry.slug === item.slug)!;
      return <article key={item.slug} className="overflow-hidden rounded-2xl border border-neutral-200">
        <Link href={`/blog/${item.slug}`} className="block"><Image src={article.image} alt={article.alt} width={1536} height={1024} sizes="(min-width: 768px) 33vw, 100vw" className="h-auto w-full object-contain" /></Link>
        <div className="p-5"><p className="text-sm text-neutral-600">{item.date} · {item.codes}</p><h3 className="mt-2 text-xl font-semibold">{item.title}</h3><p className="mt-3 leading-6 text-neutral-700">{item.motifs}</p><Link className="mt-5 inline-block font-semibold underline" href={`/blog/${item.slug}`}>View concepts &amp; sourcing guide</Link></div>
      </article>;
    })}</div>
    <p className="mt-5 leading-7"><Link className="font-semibold underline" href="/contact">Request samples &amp; a custom quote</Link> with your design codes and required US arrival date.</p>
  </section>;
}
