import Image from "next/image";
import { ArrowRight, MessageCircle } from "lucide-react";
import WhatsAppLink from "@/components/WhatsAppLink";
import { colorPhotos, floralColorCount, floralTrimImage, floralTrimPath, stockInquiry } from "@/lib/floral-trim";
import styles from "./TrimSourcing.module.css";

export function MulticolorTrim() {
  return (
    <section className={styles.feature} id="multicolor-lace-trim" aria-labelledby="multicolor-trim-heading">
      <a className={styles.image} href={floralTrimPath}>
        <Image src={floralTrimImage} alt="View the floral embroidered trim in teal, mint and other shades"
          width={960} height={668} unoptimized />
      </a>
      <div className={styles.content}>
        <p className="eyebrow"><span /> Ready stock inquiry</p>
        <h2 id="multicolor-trim-heading">Multicolor Lace Trim</h2>
        <p>Our narrow polyester floral trim comes in {floralColorCount} color options. Choose a shade for hair bows, cuffs or hems. Stock varies by shade. Send the length you need and we’ll confirm availability on WhatsApp.</p>
        <p className={styles.prompt}>Select a sample to ask about that color on WhatsApp.</p>
        <div className={styles.colors}>
          {colorPhotos.map(({ src, color }) => (
            <WhatsAppLink key={color} placement={`multicolor_stock_${color.toLowerCase().replace(" ", "_")}`}
              productCategory="Multicolor Lace Trim" message={stockInquiry(color)}
              aria-label={`Check stock for ${color.toLowerCase()} floral lace trim on WhatsApp`}>
              <Image src={src} width={1080} height={432} unoptimized alt="" />
              <span>{color} <MessageCircle size={14} aria-hidden="true" /></span>
            </WhatsAppLink>
          ))}
        </div>
        <div className={styles.actions}>
          <a href={floralTrimPath} className={styles.primary}>View floral trim <ArrowRight size={16} aria-hidden="true" /></a>
          <WhatsAppLink className={styles.link} productCategory="Multicolor Lace Trim"
            placement="multicolor_stock_other" message={stockInquiry()}>Check another color on WhatsApp</WhatsAppLink>
        </div>
        <p className={styles.note}>Want several thread colors in one motif? <a href="/custom-multicolor-embroidered-lace">Explore custom embroidery</a>.</p>
      </div>
    </section>
  );
}

export function AbayaTrim() {
  return (
    <section className={styles.feature} id="abaya-lace-trim" aria-labelledby="abaya-trim-heading">
      <div className={styles.content}>
        <p className="eyebrow"><span /> Placement guide</p>
        <h2 id="abaya-trim-heading">Abaya Lace Trim</h2>
        <p>Choose an embroidered border for your abaya by checking how the motif sits on the finished garment.</p>
        <dl className={styles.placements}>
          <div><dt>Cuffs</dt><dd>Wrap the trim around a sleeve sample and check how the flowers meet at the seam.</dd></div>
          <div><dt>Front openings</dt><dd>Lay the two edges side by side to check motif direction and alignment.</dd></div>
          <div><dt>Hems</dt><dd>Pin a length to your fabric to see how the border affects the drape.</dd></div>
        </dl>
        <div className={styles.actions}>
          <WhatsAppLink className={styles.primary} productCategory="Abaya Lace Trim" placement="abaya_trim_placement"
            message={"Hello VELORACE LACE, I need lace trim for an abaya.\nPlacement (cuffs, front opening or hem): ___\nWidth: ___\nColor: ___\nLength: ___\nDestination: ___\nI can send a garment photo. Please advise on the trim and sample options."}>
            Discuss abaya trim on WhatsApp <MessageCircle size={17} aria-hidden="true" />
          </WhatsAppLink>
          <a className={styles.link} href="/products#multicolor-lace-trim">Check stock by color</a>
        </div>
      </div>
      <a className={styles.reference} href="/products/gold-floral-embroidered-lace-trim">
        <Image src="/products/embroidered-lace/embroidered-lace-gold-floral.webp" alt="Scalloped gold floral embroidery on dark mesh"
          width={1100} height={1100} sizes="(max-width: 820px) 88vw, (max-width: 1400px) 40vw, 560px" />
        <span>View gold floral trim for custom development <ArrowRight size={16} aria-hidden="true" /></span>
      </a>
    </section>
  );
}
