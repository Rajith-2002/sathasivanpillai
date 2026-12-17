export const siteConfig = {
  businessName: "RM Sathasivan Pillai",
  tagline: "Kuzhithurai's Family Clothing House",
  tamilTagline: "குடும்பம் முழுவதற்கும் ஆடைகள்",
  description:
    "Silk sarees and kurtis, crisp shirts and veshtis, bright kidswear and complete wedding collections, all under one roof at RM Sathasivan Pillai, Kuzhithurai.",
  logo: {
    src: "/images/logo/rm-sathasivan-pillai-logo.png",
    alt: "RM Sathasivan Pillai Official Logo",
    width: 666,
    height: 424,
  },
  contact: {
    phoneDisplay: "+91 89038 73679",
    phoneHref: "tel:+918903873679",
    whatsappNumber: "918903873679",
    hours: "Open every day · 9 AM – 9 PM",
    hoursShort: "9 AM – 9 PM Daily",
    addressLine: "Main Road, near Kuzhithurai Bus Stop",
    fullAddress:
      "Main Road, near Kuzhithurai Bus Stop, Kuzhithurai, Kanyakumari District, Tamil Nadu 629163",
    googleMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=RM+Sathasivan+Pillai+Main+Road+Kuzhithurai+Bus+Stop+Kanyakumari+629163",
    googleMapsEmbedUrl:
      "https://maps.google.com/maps?q=RM%20Sathasivan%20Pillai%20Main%20Road%20Kuzhithurai%20Bus%20Stop%20Tamil%20Nadu%20629163&t=&z=16&ie=UTF8&iwloc=&output=embed",
  },
  social: {
    instagram: "https://www.instagram.com/",
    facebook: "https://www.facebook.com/",
    website: "https://sathasivanpillai.com/",
  },
  navLinks: [
    { label: "Women", href: "/women" },
    { label: "Men", href: "/men" },
    { label: "Kids", href: "/kids" },
    { label: "Wedding", href: "/wedding" },
    { label: "New In", href: "/new-in" },
    { label: "Visit Us", href: "/visit-us" },
    { label: "About", href: "/about" },
  ],
  announcements: [
    "Open every day · 9 AM – 9 PM",
    "Women · Men · Kids · Wedding, all under one roof",
    "Main Road, near Kuzhithurai Bus Stop",
  ],
  marqueeItems: [
    "Silk Sarees",
    "Churidars",
    "Kurtis",
    "Formal Shirts",
    "Veshtis & Dhotis",
    "Festive Edit",
  ],
};

/**
 * Generates a WhatsApp deep link using the single central showroom number.
 * @param {string} message
 * @returns {string}
 */
export function getWhatsAppUrl(message) {
  const defaultMsg =
    "Hello RM Sathasivan Pillai, I would like to enquire about your clothing collections at your Kuzhithurai showroom.";
  const encoded = encodeURIComponent(message || defaultMsg);
  return `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encoded}`;
}

/**
 * Generates a formatted product availability WhatsApp message.
 */
export function getProductWhatsAppMessage({
  name,
  productCode,
  price,
  colour,
  size,
}) {
  const formattedPrice = `₹${Number(price).toLocaleString("en-IN")}`;
  return [
    "Hello RM Sathasivan Pillai,",
    "",
    "I am interested in the following product:",
    "",
    `Product: ${name}`,
    `Product Code: ${productCode}`,
    `Price: ${formattedPrice}`,
    `Colour: ${colour || "Standard"}`,
    `Size: ${size || "Free"}`,
    "",
    "Please let me know whether this product is available in your showroom.",
    "",
    "Thank you.",
  ].join("\n");
}
