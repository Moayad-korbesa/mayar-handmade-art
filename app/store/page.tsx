import { Suspense } from "react";
import { wa } from "@/data/site";
import Catalog from "./Catalog";

export default function Store() {
  return (
    <>
      <section className="hero">
        <div className="wrap head">
          <h1>مجموعتنا المصنوعة يدوياً</h1>
          <p>تحف فنية مصنوعة يدوياً بشغف.</p>
        </div>
      </section>
      <section>
        <Suspense>
          <Catalog />
        </Suspense>
      </section>
      <section className="alt">
        <div className="wrap head reveal">
          <h2>هل تخطط لحفل زفاف، استقبال مولود أو مناسبة استثنائية؟</h2>
          <p>نصمم التحف اليدوية وملصقات شخصية وتوزيعات فاخرة.</p>
          <a className="btn" href={wa("أود تنسيق طلب خاص")}>
            تنسيق طلب خاص عبر واتساب
          </a>
        </div>
      </section>
    </>
  );
}
