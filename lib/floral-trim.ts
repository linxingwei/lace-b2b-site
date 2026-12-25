export const floralTrimPath = "/products/multicolor-floral-embroidered-lace-trim";
export const floralTrimImage = `${floralTrimPath}/floral-lace-colors.avif`;

// The palette describes the style. Stock is checked for each shade and length.
export const floralColorCount = 20;
export const colorPhotos = [
  { src: `${floralTrimPath}/floral-lace-pink.avif`, color: "Pink" },
  { src: `${floralTrimPath}/floral-lace-royal-blue.avif`, color: "Royal blue" },
  { src: `${floralTrimPath}/floral-lace-yellow.avif`, color: "Yellow" },
] as const;

export function stockInquiry(color?: string) {
  return [
    "Hello VELORACE LACE, could you check current stock for the floral embroidered polyester lace trim?",
    `Color: ${color ?? "___"}`,
    "Length needed (yards or meters): ___",
    "Destination country: ___",
    "Please confirm the shade and available length before I order.",
  ].join("\n");
}
