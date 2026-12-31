"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import ProductCard from "@/components/ProductCard";
import { categories, products } from "@/data/products";

export default function Catalog() {
  const router = useRouter();
  const cat = useSearchParams().get("c") ?? "";
  const [sort, setSort] = useState("");
  const list = products.filter((p) => !cat || p.category === cat);
  if (sort) list.sort((a, b) => a.name.localeCompare(b.name, "ar"));

  return (
    <div className="wrap">
      <div className="filters">
        {[{ id: "", name: "جميع الإبداعات" }, ...categories].map((c) => (
          <button
            key={c.id}
            className={cat === c.id ? "chip on" : "chip"}
            aria-pressed={cat === c.id}
            onClick={() =>
              router.replace(c.id ? `/store/?c=${c.id}` : "/store/", {
                scroll: false,
              })
            }
          >
            {c.name}
          </button>
        ))}
        <select
          aria-label="الترتيب"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="">الترتيب: المختارات</option>
          <option value="name">الاسم</option>
        </select>
      </div>
      <p>عرض {list.length.toLocaleString("ar-EG")} من المنتجات</p>
      <div className="grid four">
        {list.map((p) => (
          <ProductCard key={p.slug} p={p} />
        ))}
      </div>
      {!list.length && (
        <p>لا توجد منتجات في هذا القسم. اختر «جميع الإبداعات».</p>
      )}
    </div>
  );
}
