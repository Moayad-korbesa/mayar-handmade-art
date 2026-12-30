"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "./Icon";
import { navItems } from "@/data/site";

export default function BottomNav() {
  const pathname = usePathname();
  if (pathname.startsWith("/product/")) return null; // the product page has its own purchase bar

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : href.startsWith("/store") && pathname.startsWith("/store");

  return (
    <nav className="bottom-nav" aria-label="التنقل السفلي">
      {navItems.map((item) => (
        <Link
          key={item.label}
          href={item.href}
          aria-current={isActive(item.href) ? "page" : undefined}
          {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          <Icon name={item.icon} size={20} />
          <span>{item.label}</span>
        </Link>
      ))}
    </nav>
  );
}
