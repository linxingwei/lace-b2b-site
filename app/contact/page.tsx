import { newStyles } from "@/lib/new-arrivals";
import QuoteForm from "@/components/QuoteForm";
import beadedPatches from "@/lib/beaded-patches.json";
import { hairBowDesigns } from "@/lib/hair-bow-lace";
import { createPageMetadata } from "@/lib/seo";
export const metadata = createPageMetadata("Contact VELORACE LACE for Wholesale Inquiries", "Contact VELORACE LACE for lace trim samples, wholesale catalogs, custom development and garment accessory quotations.", "/contact");
export default function ContactPage({ searchParams }: { searchParams: { hair_bow?: string | string[]; new_style?: string | string[]; lace_trim?: string | string[]; beaded_patch?: string | string[] } }) {
  const reference = typeof searchParams.hair_bow === "string" ? searchParams.hair_bow : undefined;
  const design = hairBowDesigns.find(item => item.referenceId === reference);
  const newStyle = newStyles.find(item => item.id === searchParams.new_style);
  const beadedDesign = typeof searchParams.beaded_patch === "string" ? beadedPatches.find(item => String(item.number) === searchParams.beaded_patch) : undefined;
  const isHairBow = reference === "collection" || Boolean(design);
  const trimIntent = !beadedDesign && !newStyle && !isHairBow && (searchParams.lace_trim === "wholesale" || searchParams.lace_trim === "custom") ? searchParams.lace_trim : undefined;
  return <main><section className="quote-section standalone-contact"><div className="quote-intro"><p className="eyebrow eyebrow-light"><span /> Contact VELORACE LACE</p><h1>Tell us what<br />you are <em>developing.</em></h1><p>Use the form to send your product type, estimated quantity, destination and project details. To share reference images, contact us on WhatsApp. Our Guangzhou trade team will review your requirements and advise next steps.</p><address><strong>Email</strong><a href="mailto:sales@veloracelace.com">sales@veloracelace.com</a><strong>WhatsApp</strong><a href="https://wa.me/message/IXEEGXESENF6F1">+86 157 6795 6637</a><strong>Location</strong><span>Guangzhou, China</span></address></div><QuoteForm initialProduct={beadedDesign ? "Beaded Patches" : newStyle ? newStyle.category : isHairBow ? "Hair Bow Lace / Kids Lace Trim" : trimIntent ? "Lace Trim" : ""} initialRequest={trimIntent === "custom" ? "Custom design support" : "Wholesale quotation"} initialDesignReference={beadedDesign ? `BP-${beadedDesign.number}` : undefined} initialRequirement={beadedDesign ? `Design reference: #${beadedDesign.number} — ${beadedDesign.name}\n` : newStyle ? `Development reference: ${newStyle.id} — ${newStyle.name}\n` : design ? `Design reference: ${design.referenceId} — ${design.name}\n` : ""} /></section></main>; }
