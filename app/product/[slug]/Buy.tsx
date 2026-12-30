"use client";
import { useState } from "react";
import { wa } from "@/data/site";

export default function Buy({ name }: { name: string }) {
  const [n, setN] = useState(1);
  return (
    <>
      <div className="card note"><h3>اللون والرائحة حسب الطلب</h3><p>اطلب المنتج عبر واتساب وسنساعدك في اختيار الألوان والروائح المتوفرة وإتمام الشراء.</p></div>
      <div className="qty">
        <button className="chip" aria-label="إنقاص" onClick={() => setN(Math.max(1, n - 1))}>−</button>
        <output>{n}</output>
        <button className="chip" aria-label="زيادة" onClick={() => setN(n + 1)}>+</button>
      </div>
      <a className="btn wide" href={wa(`مرحباً، أود طلب: ${name}\nالعدد: ${n}`)} target="_blank" rel="noreferrer">اطلب المنتج عبر واتساب</a>
    </>
  );
}
