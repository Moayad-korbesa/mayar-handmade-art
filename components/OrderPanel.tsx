"use client";

import { useState } from "react";
import { Icon } from "./Icon";
import { Product, colorSwatches, formatUSD } from "@/data/products";
import { productPage as t } from "@/data/home";
import { site } from "@/data/site";
import { orderMessage, whatsappLink } from "@/lib/whatsapp";

export default function OrderPanel({ product, colorable }: { product: Product; colorable: boolean }) {
  const [qty, setQty] = useState(1);
  const [color, setColor] = useState<string | null>(null);

  const totalUSD = product.priceUSD * qty;
  const totalSAR = product.priceSAR * qty;
  const href = whatsappLink(
    orderMessage({
      name: product.title ?? product.name,
      qty,
      color: color ?? undefined,
      totalSAR,
    }),
  );

  return (
    <>
      {colorable && (
        <section className="callout">
          <div className="callout-head">
            <span className="callout-icon">
              <Icon name="palette" size={18} />
            </span>
            <div>
              <h2>{t.colorTitle}</h2>
              <small>{t.colorEyebrow}</small>
            </div>
          </div>
          <p className="callout-note">
            <strong>{t.colorNoteLabel}</strong> {t.colorNote}
          </p>
          <div className="swatches-box">
            <div className="swatches-head">
              <span>{t.swatchesEyebrow}</span>
              <strong>{t.swatchesTitle}</strong>
            </div>
            <div className="swatches">
              {colorSwatches.map((s) => (
                <button
                  key={s.en}
                  type="button"
                  className={`swatch${color === s.ar ? " active" : ""}`}
                  aria-pressed={color === s.ar}
                  onClick={() => setColor((c) => (c === s.ar ? null : s.ar))}
                >
                  <span className="swatch-dot" style={{ background: s.hex, boxShadow: `0 0 8px ${s.hex}` }} />
                  <span>
                    <b>{s.ar}</b>
                    <small>{s.en}</small>
                  </span>
                </button>
              ))}
            </div>
            <p className="swatches-foot">{t.swatchesFoot}</p>
          </div>
        </section>
      )}

      <div className="stepper-row">
        <div>
          <h2>{t.qtyTitle}</h2>
          <small>{t.qtyHint}</small>
        </div>
        <div className="stepper">
          <button type="button" aria-label="إنقاص الكمية" onClick={() => setQty((q) => Math.max(1, q - 1))}>
            <Icon name="minus" size={14} />
          </button>
          <output aria-live="polite">{qty}</output>
          <button type="button" aria-label="زيادة الكمية" onClick={() => setQty((q) => Math.min(99, q + 1))}>
            <Icon name="plus" size={14} />
          </button>
        </div>
      </div>

      <div className="order-cta">
        <a className="btn btn-gold btn-block btn-lg" href={href} target="_blank" rel="noopener noreferrer">
          {t.orderButton}
          <Icon name="chat" size={20} />
        </a>
        <p className="order-note">{t.orderNote}</p>
      </div>

      {/* Sticky quick-buy bar (mobile / tablet) */}
      <aside className="buybar" aria-label="شريط الشراء السريع">
        <div className="container buybar-inner">
          <a className="btn btn-gold" href={href} target="_blank" rel="noopener noreferrer">
            {t.barButton}
            <Icon name="chat" size={18} />
          </a>
          <div className="buybar-total">
            <small>{t.barLabel}</small>
            <strong>{formatUSD(totalUSD)}</strong>
            <small>
              {totalSAR} {site.currency} • {t.barNote}
            </small>
          </div>
        </div>
      </aside>
    </>
  );
}
