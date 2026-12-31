import Link from "next/link";
import { categoryName, Product } from "@/data/products";
import { wa } from "@/data/site";
import { formatPrice, prices } from "@/data/prices";

export default function ProductCard({ p }: { p: Product }) {
  return (
    <article className="card product reveal">
      <Link href={`/product/${p.slug}`} className="media">
        <img src={p.image} alt={p.name} loading="lazy" />
        {p.badge && <span className="badge">{p.badge}</span>}
      </Link>
      <small>{categoryName(p.category)}</small>
      <h3>
        <Link href={`/product/${p.slug}`}>{p.name}</Link>
      </h3>
      <p className="price">{formatPrice(prices[p.slug])}</p>
      <a
        className="btn"
        href={wa(`مرحباً، أود طلب: ${p.name}`)}
        target="_blank"
        rel="noreferrer"
      >
        اطلب عبر واتساب
      </a>
    </article>
  );
}
