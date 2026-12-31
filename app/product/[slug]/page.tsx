import Link from "next/link";
import { notFound } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import { categoryName, products } from "@/data/products";
import Buy from "./Buy";
import Gallery from "@/components/Gallery";
import { gallery } from "@/data/gallery";
import { formatPrice, prices } from "@/data/prices";

export const dynamicParams = false;
export const generateStaticParams = () =>
  products.map(({ slug }) => ({ slug }));

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = products.find((x) => x.slug === slug);
  if (!p) notFound();
  return (
    <section>
      <div className="wrap">
        <p>
          <Link href="/">الرئيسية</Link> / <Link href="/store/">المتجر</Link> /{" "}
          {p.name}
        </p>
        <div className="split top">
          <div>
            <span className="pill">
              {categoryName(p.category)} · مصنوع يدوياً 100%
            </span>
            <h1>{p.name}</h1>
            <p className="price">{formatPrice(prices[p.slug])}</p>
            <p className="card">{p.text}</p>
            <Buy key={p.slug} name={p.name} price={prices[p.slug]} />
          </div>
          <Gallery
            key={p.slug}
            images={gallery[p.slug] ?? [p.image]}
            alt={p.name}
          />
        </div>
        <h2>إبداعات متناغمة قد تنال إعجابكم</h2>
        <div className="grid four">
          {products
            .filter((x) => x.slug !== slug)
            .slice(0, 4)
            .map((x) => (
              <ProductCard key={x.slug} p={x} />
            ))}
        </div>
      </div>
    </section>
  );
}
