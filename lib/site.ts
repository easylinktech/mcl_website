export const site = {
  name: "Metal Crowns Limited",
  founded: "1978",
  email: "contactus@metalcrowns.com",
  phoneDisplay: "+254 722 209 648 | +254 731 310 165 | +254 731 310 800 | +254 731 310 800",
  phoneHref: "+254722209648",
  address: "P.O. Box 45484–00100, Nanyuki Road, Nairobi, Kenya",
  website: "https://www.metalcrowns.co.ke",
  mapUrl: "https://maps.app.goo.gl/BZfPyNCbnWjBYLei9",
  mapEmbedUrl: "https://www.google.com/maps?q=Metal%20Crowns%20Limited%2C%20Nanyuki%20Road%2C%20Nairobi&z=16&output=embed",
  locations: [
    { city: "Nairobi", country: "Kenya", detail: "Crown caps and plastic closures" },
    { city: "Dar es Salaam", country: "Tanzania", detail: "Plastic closures" },
  ],
} as const;

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || site.website;
export const openEnquiryEvent = "mcl:open-enquiry";

export const crownSpecs = [
  ["Closure", "Pry-off metal crown"],
  ["Gauge", "0.16–0.235 mm, subject to application and confirmation"],
  ["Liner", "Clear or opaque"],
  ["Decoration", "Printed crown; under-liner print or ink-jet coding options"],
] as const;

export const closureFormats = [
  ["MCA glass neck", "AF8 RGB", "Two-piece"],
  ["PCO 1810", "AF7", "Two-piece"],
  ["PCO 1881", "CSD 6 / 5 / 8 / hot-fill options", "Single-piece"],
  ["30/25", "Three-start", "Single-piece"],
  ["29/25", "Three-start", "Single-piece"],
] as const;
