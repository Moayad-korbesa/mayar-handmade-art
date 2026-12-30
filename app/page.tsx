import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { categories, products } from "@/data/products";
import { wa } from "@/data/site";

const perks = [
  ["قطع يدوية فريدة", "تُصنع بعناية في دفعات مصغرة للحفاظ على أدق التفاصيل."],
  [
    "مكونات وخامات طبيعية",
    "شمع صويا عضوي نقي، زبدة شيا خام، وخيوط قطنية آمنة.",
  ],
  ["مُصممة للإهداء الفاخر", "صناديق فاخرة مع بطاقات تهنئة مخطوطة باليد."],
];
const steps = [
  ["اختر قطعتك المفضلة", "من الكونكريت، الشمع، الصابون، الأطقم، أو البوكسات."],
  ['اضغط "اطلب عبر واتساب"', "ليتم تحويل طلبك مباشرة لصاحبة المشروع."],
  ["تنسيق اللون والرائحة", "نرشدك للألوان والروائح المتوفرة ونتمم الشراء."],
];
const reasons = [
  ["خامات طبيعية وآمنة 100%", "دون بارابين أو مواد ضارة."],
  ["تصاميم يدوية فريدة", "تفاصيل خاصة تجعل كل قطعة لا تتكرر."],
  ["تواصل مباشر عبر واتساب", "استشارات شخصية وتنسيق طلبات وألوان."],
  ["تغليف صديق للبيئة", "أكياس قطنية وعبوات معاد تدويرها."],
];
// آراء تجريبية من التصميم: استبدلها بآراء حقيقية
const reviews = [
  [
    "سارة المنصور",
    "الرياض",
    "شمعة حلم الجمشت وإناء الخزف أضافا لغرفة نومي سحراً وهدوءاً لا يوصف.",
  ],
  [
    "عبدالرحمن الشريف",
    "جدة",
    "طلبت صينية الريزن مع باقة هدايا مخصصة، والتغليف أبهر كل الضيوف.",
  ],
  [
    "نورة القحطاني",
    "الدمام",
    "صابون الورد المخملي ومعلقة المكرمية أضافا لمسة دافئة لمنزلي.",
  ],
];

function Cards({
  items,
  cols,
  numbered,
}: {
  items: string[][];
  cols: string;
  numbered?: boolean;
}) {
  return (
    <div className={`grid ${cols}`}>
      {items.map(([title, text], i) => (
        <div className="card reveal" key={title}>
          {numbered && <b className="num">{(i + 1).toLocaleString("ar-EG")}</b>}
          <h3>{title}</h3>
          <p>{text}</p>
        </div>
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap split">
          <div>
            <span className="pill">
              صُنعت يدوياً بكل حب في دفعات صغيرة ومحدودة
            </span>
            <h1>
              أضفوا لمسة من <em>دفء الحِرفة</em> وفخامة الصنع اليدوي
            </h1>
            <p>
              شموع صويا طبيعية مسكوبة يدوياً، صابون نباتي فاخر، صواني ريزن،
              وديكورات مكرمية منسوجة بإتقان.
            </p>
            <Link className="btn" href="/store/">
              استكشف المجموعة
            </Link>{" "}
            <a className="btn ghost" href="#story">
              قصتنا ورؤيتنا
            </a>
          </div>
          <figure>
            <img src="/images/hero.jpg" alt="شموع ميار" />
            <figcaption>تشكيلة الفخامة المتكاملة</figcaption>
          </figure>
        </div>
      </section>

      <section id="story" className="alt">
        <div className="wrap">
          <div className="split reveal">
            <img
              className="round"
              src="/images/story.jpg"
              alt="صناعة الشمع يدوياً"
            />
            <div>
              <h2>صُنعت لتهدئة الروح، وشُكّلت بإتقان وشغف</h2>
              <p>
                في «ميار للحرف اليدوية»، نؤمن بأن القطع المصنوعة باليد تحمل روح
                صانعها، فهي ليست مجرد مقتنيات، بل طقس يومي من السكينة والفخامة
                الهادئة.
              </p>
              <p>
                نلتزم باستخدام أنقى الخامات الطبيعية والآمنة، بعيداً عن التصنيع
                الآلي.
              </p>
            </div>
          </div>
          <Cards items={perks} cols="three" />
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="head">
            <h2>تجربة شراء مريحة وسلسة عبر واتساب</h2>
            <p>بلا تعقيدات أو إجراءات دفع مطولة.</p>
          </div>
          <Cards items={steps} cols="three center" numbered />
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="head">
            <h2>أقسام الحِرف اليدوية المختارة</h2>
          </div>
          <div className="grid five">
            {categories.map((c) => (
              <Link
                key={c.id}
                href={`/store/?c=${c.id}`}
                className="cat reveal"
              >
                <img src={`/images/${c.image}.jpg`} alt="" loading="lazy" />
                <span>
                  <h3>{c.name}</h3>
                  <small>{c.text}</small>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="alt">
        <div className="wrap">
          <div className="head">
            <h2>إبداعات ميار المميزة</h2>
          </div>
          <div className="grid four">
            {[
              "ahlan-ramadan-lantern",
              "rose-heart-bear-candle",
              "violet-bubble-set",
              "sky-blue-birthday-cake-candle",
            ].map((s) => (
              <ProductCard key={s} p={products.find((p) => p.slug === s)!} />
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="head">
            <h2>لماذا يختار أصحاب الذوق الرفيع «ميار»؟</h2>
          </div>
          <Cards items={reasons} cols="four" />
        </div>
      </section>

      <section className="alt">
        <div className="wrap">
          <div className="head">
            <h2>لحظات لا تُنسى في ذاكرة أحبتنا</h2>
          </div>
          <div className="grid three">
            {reviews.map(([name, city, text]) => (
              <blockquote className="card reveal" key={name}>
                <div className="gold">★★★★★</div>
                <p>{text}</p>
                <b>{name}</b> <small>{city}</small>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <section className="hero">
        <div className="wrap head reveal">
          <h2>هل أنتم مستعدون لتزيين مساحتكم بلمسة يدوية تأسر الحواس؟</h2>
          <p>تواصلوا معنا لطلب قطع مخصصة، توزيعات المناسبات والأعراس.</p>
          <a className="btn" href={wa()}>
            اطلب عبر واتساب الآن
          </a>
        </div>
      </section>
    </>
  );
}
