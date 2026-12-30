"use client";

import { usePathname } from "next/navigation";
import { Icon } from "./Icon";
import { whatsappLink } from "@/lib/whatsapp";

export default function FloatingWhatsApp() {
  const pathname = usePathname();
  if (pathname.startsWith("/product/")) return null;
  return (
    <a
      className="fab"
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="محادثة واتساب سريعة"
    >
      <Icon name="chat" size={22} />
    </a>
  );
}
