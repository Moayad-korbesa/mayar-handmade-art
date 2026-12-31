import type { Metadata } from "next";
import { Noto_Naskh_Arabic } from "next/font/google";
import Link from "next/link";
import Header from "@/components/Header";
import ScrollReveal from "@/components/ScrollReveal";
import { categories } from "@/data/products";
import { site, wa } from "@/data/site";
import "./globals.css";

const font = Noto_Naskh_Arabic({ subsets: ["arabic", "latin"] });
export const metadata: Metadata = {
  title: site.name,
  description: "شموع صويا، صابون نباتي وقطع مصنوعة يدوياً",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl">
      <body className={font.className}>
        <Header />
        <ScrollReveal />
        <main>{children}</main>
        <footer id="contact">
          <div className="wrap grid three">
            <div>
              <h3 className="gold">{site.name}</h3>
              <p>
                شموع صويا طبيعية، صابون نباتي فاخر، صواني ريزن، وديكورات مكرمية
                صُنعت لتضفي السكينة على مساحاتكم.
              </p>
            </div>
            <div>
              <h3 className="gold">المجموعات</h3>
              {categories.map((c) => (
                <Link key={c.id} href={`/store/?c=${c.id}`}>
                  {c.name}
                </Link>
              ))}
            </div>
            <div>
              <h3 className="gold">تواصل مباشر</h3>
              <a href={wa()} dir="ltr">
                +{site.whatsapp}
              </a>
              <a href={`https://instagram.com/${site.instagram}`} dir="ltr">
                @{site.instagram}
              </a>
            </div>
          </div>
          <p className="wrap copy">
            © {new Date().getFullYear()} {site.name}. جميع الحقوق محفوظة.
          </p>
        </footer>
        <a className="btn float" href={wa()} target="_blank" rel="noreferrer">
          محادثة واتساب
        </a>
      </body>
    </html>
  );
}
