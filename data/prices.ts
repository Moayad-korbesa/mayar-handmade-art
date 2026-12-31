// Prices in new Syrian pounds. Key = product slug from products.ts
export const prices: Record<string, number> = {
  // "velvet-rose": 500,
};

export const formatPrice = (n?: number) =>
  n === undefined ? "السعر عند الطلب" : `${n.toLocaleString("ar-SY")} ل.س`;
