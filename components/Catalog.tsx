"use client";

import { useEffect, useMemo, useState } from "react";
import ProductCard from "./ProductCard";
import { Icon } from "./Icon";
import { CategoryId, Product, categories } from "@/data/products";

type Cat = "all" | CategoryId;

export default function Catalog({
  products,
  placeholder,
  note,
}: {
  products: Product[];
  placeholder: string;
  note: string;
}) {
  const [cat, setCat] = useState<Cat>("all");
  const [query, setQuery] = useState("");

  // Support links like /store?cat=candles from the home page (keeps the page fully static)
  useEffect(() => {
    const c = new URLSearchParams(window.location.search).get("cat");
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reading the URL once on mount keeps the page static
    if (c && categories.some((x) => x.id === c)) setCat(c as Cat);
  }, []);

  const counts = useMemo(() => {
    const map: Record<string, number> = { all: products.length };
    products.forEach((p) => (map[p.category] = (map[p.category] ?? 0) + 1));
    return map;
  }, [products]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter(
      (p) =>
        (cat === "all" || p.category === cat) &&
        (!q || `${p.name} ${p.scent} ${p.typeLabel}`.toLowerCase().includes(q)),
    );
  }, [products, cat, query]);

  return (
    <>
      <div className="filters">
        <label className="search">
          <Icon name="search" size={18} />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={placeholder}
            aria-label="بحث"
          />
        </label>

        <div className="chips" role="tablist" aria-label="الأقسام">
          {categories.map((c) => (
            <button
              key={c.id}
              type="button"
              role="tab"
              aria-selected={cat === c.id}
              className={`chip${cat === c.id ? " active" : ""}`}
              onClick={() => setCat(c.id)}
            >
              {c.label}
              <span className="chip-count">{counts[c.id] ?? 0}</span>
            </button>
          ))}
        </div>

        <p className="filters-note">
          <span>{note}</span>
          <span>عرض {visible.length} ابتكاراً مصنوعاً يدوياً متاحاً الآن</span>
        </p>
      </div>

      {visible.length ? (
        <div className="grid-products">
          {visible.map((p) => (
            <ProductCard key={p.slug} product={p} variant="store" />
          ))}
        </div>
      ) : (
        <p className="empty">لا توجد نتائج مطابقة لبحثك.</p>
      )}
    </>
  );
}
