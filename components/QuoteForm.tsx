"use client";

import { ArrowRight, MessageCircle } from "lucide-react";
import { FormEvent, useState } from "react";
import { trackEvent } from "@/lib/analytics";

type Status = "idle" | "sending" | "sent" | "fallback" | "error";
type WhatsAppFallback = { url: string; product: string };

export default function QuoteForm({ initialProduct = "", initialRequirement = "", initialRequest = "Wholesale quotation", initialDesignReference }: { initialProduct?: string; initialRequirement?: string; initialRequest?: "Wholesale quotation" | "Custom design support"; initialDesignReference?: string } = {}) {
  const [status, setStatus] = useState<Status>("idle");
  const [whatsappFallback, setWhatsappFallback] = useState<WhatsAppFallback | null>(null);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const fields = Object.fromEntries(data.entries());
    const params = new URLSearchParams(window.location.search);
    const landingPage = window.sessionStorage.getItem("velora_landing_page") || window.location.pathname;
    const firstSource = window.sessionStorage.getItem("velora_utm_source") || params.get("utm_source") || "";
    const firstReferrer = window.sessionStorage.getItem("velora_referrer") || document.referrer || "direct";
    const payload = { ...fields, page: window.location.href, source: firstSource || firstReferrer, landing_page: landingPage, utm_source: firstSource, utm_medium: window.sessionStorage.getItem("velora_utm_medium") || params.get("utm_medium") || "", utm_campaign: window.sessionStorage.getItem("velora_utm_campaign") || params.get("utm_campaign") || "" };
    const message = ["Hello VELORACE LACE, I would like to discuss a wholesale inquiry.", `Name: ${fields.name}`, `Email: ${fields.email}`, `WhatsApp: ${fields.whatsapp}`, `Product: ${fields.product}`, `Request: ${fields.request}`, `Quantity / requirement: ${fields.requirement}`, `Page: ${window.location.href}`].join("\n");
    const whatsappUrl = `https://wa.me/8615767956637?text=${encodeURIComponent(message)}`;
    const product = String(fields.product || "");
    const offerWhatsAppFallback = () => {
      setWhatsappFallback({ url: whatsappUrl, product });
      setStatus("fallback");
    };

    setWhatsappFallback(null);
    setStatus("sending");
    try {
      const response = await fetch("/api/inquiry", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(payload) });
      const result = await response.json();
      if (response.ok && result.delivered) {
        setStatus("sent");
        form.reset();
        trackEvent("generate_lead", { inquiry_method: "form", product_category: product, design_reference: initialDesignReference, landing_page: landingPage, page_path: window.location.pathname, utm_source: firstSource, utm_medium: payload.utm_medium, utm_campaign: payload.utm_campaign, referrer: firstReferrer });
        return;
      }
      if ((response.ok && result.fallback === "whatsapp") || response.status >= 500) {
        offerWhatsAppFallback();
        return;
      }
      setStatus("error");
    } catch {
      offerWhatsAppFallback();
    }
  }

  return (
    <form className="quote-form" onSubmit={submit}>
      <input className="honeypot" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className="field-row"><label>YOUR NAME<input name="name" required maxLength={100} autoComplete="name" placeholder="Jane Smith" /></label><label>WORK EMAIL<input name="email" type="email" required maxLength={160} autoComplete="email" placeholder="jane@brand.com" /></label></div>
      <div className="field-row"><label>WHATSAPP (OPTIONAL)<input name="whatsapp" maxLength={80} autoComplete="tel" placeholder="+1 555 000 0000" /></label><label>PRODUCT TYPE<select name="product" required defaultValue={initialProduct}><option value="" disabled>Select a category</option><option>Embroidery Lace</option><option>Lace Trim</option><option>Custom Multicolor Embroidered Lace</option><option>Hair Bow Lace / Kids Lace Trim</option><option>Bridal Lace</option><option>3D Flower Applique</option><option>Eyelash Lace Trim</option><option>Beaded Patches</option><option>Other Custom Development</option></select></label></div>
      <label>WHAT DO YOU NEED?<select name="request" defaultValue={initialRequest}><option>Wholesale quotation</option><option>Sample / strike-off quotation</option><option>Wholesale catalog</option><option>Custom design support</option></select></label>
      {initialRequirement && <p className="form-note">Your design reference is prefilled. Add your target dimensions, colors, quantity (pieces, pairs or yards) and delivery country/postcode below before sending.</p>}
      <label>PROJECT DETAILS<textarea name="requirement" required defaultValue={initialRequirement} maxLength={1600} rows={5} placeholder="Design number or reference, intended application, width or size, colors, approximate quantity, destination country/postcode and target date." /></label>
      <button className="button button-gold" type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending inquiry..." : "Send wholesale inquiry"}<ArrowRight size={17} /></button>
      <p className={`form-note form-${status}`} aria-live="polite">{status === "sent" ? "Thank you. Your inquiry was submitted for review. If you do not receive a reply, please contact us on WhatsApp." : status === "fallback" ? "Automatic delivery was unavailable. Continue in WhatsApp below, then tap Send to complete your inquiry." : status === "error" ? "We could not submit these details. Please review the required fields or use WhatsApp Business." : "Your details remain private. Send your requirement for review by our trade team."}</p>
      {status !== "sent" && (whatsappFallback ? (
        <button type="button" className="form-whatsapp form-whatsapp-fallback" onClick={() => {
          window.open(whatsappFallback.url, "_blank", "noopener,noreferrer");
          trackEvent("whatsapp_lead_click", {
            inquiry_method: "whatsapp", product_category: whatsappFallback.product, design_reference: initialDesignReference,
            cta_placement: "inquiry_form_fallback", page_path: window.location.pathname,
            landing_page: window.sessionStorage.getItem("velora_landing_page") || window.location.pathname,
            link_url: "https://wa.me/", link_text: "Continue in WhatsApp",
          });
        }}><MessageCircle size={16} /> Continue in WhatsApp</button>
      ) : (
        <a className="form-whatsapp" href={initialDesignReference ? `https://wa.me/8615767956637?text=${encodeURIComponent(`Hello VELORACE LACE, I would like a quote for ${initialRequirement.trim()}.`)}` : "https://wa.me/message/IXEEGXESENF6F1"} target="_blank" rel="noreferrer" data-product-category={initialProduct || "General Lace & Embellishments"} data-cta-placement="inquiry_form_whatsapp_option" data-design-reference={initialDesignReference}><MessageCircle size={16} /> Prefer WhatsApp Business?</a>
      ))}
    </form>
  );
}
