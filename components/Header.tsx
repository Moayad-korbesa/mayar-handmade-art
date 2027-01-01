"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { site, wa } from "@/data/site";

const links = [
  ["/", "الرئيسية"],
  ["/store/", "المتجر"],
  ["/#story", "قصتنا"],
  ["/#contact", "تواصل معنا"],
];

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header>
      <div className="wrap bar">
        <Link href="/" className="brand">
          <img src="/logo.png" alt="" width={48} height={48} />
          <span>
            {site.name}
            <small>{site.latin}</small>
          </span>
        </Link>
        <button
          className="menu"
          aria-expanded={open}
          aria-label="القائمة"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
        <nav className={open ? "open" : ""}>
          {links.map(([href, label]) => (
            <Link
              key={href}
              href={href}
              className={path === href ? "active" : ""}
              onClick={() => setOpen(false)}
            >
              {label}
            </Link>
          ))}
        </nav>
        <a className="btn" href={wa()} target="_blank" rel="noreferrer">
          اطلب عبر واتساب
        </a>
      </div>
    </header>
  );
}
