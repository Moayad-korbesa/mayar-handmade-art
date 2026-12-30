import Link from "next/link";
import { Icon } from "./Icon";
import { navItems, site } from "@/data/site";
import { whatsappLink } from "@/lib/whatsapp";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p className="footer-brand">{site.name}</p>
        <p className="footer-desc">{site.description}</p>
        <ul className="footer-links">
          {[...navItems].reverse().map((item) => (
            <li key={item.label}>
              <Link href={item.href} {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <a className="footer-wa" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
          خدمة المساعد الشخصي واتساب
          <Icon name="chat" size={16} />
        </a>
        <p className="footer-copy">{site.copyright}</p>
      </div>
    </footer>
  );
}
