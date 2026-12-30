export const site = {
  name: "ميار للحرف اليدوية",
  latin: "Mayar Handmades",
  whatsapp: "966501234567", // رقمك بدون +
  instagram: "mayarhandmades",
};
export const wa = (text = "مرحباً، أود الاستفسار عن منتجاتكم") =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
