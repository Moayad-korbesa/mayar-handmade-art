export const site = {
  name: "Mayar Handmades",
  latin: "Mayar Handmades Art",
  whatsapp: "963985458349", // رقمك بدون +
  instagram: "mayars_handmade_art",
};
export const wa = (text = "مرحباً، أود الاستفسار عن منتجاتكم") =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
