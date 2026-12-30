import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section container center-block">
      <h1 className="h2">الصفحة غير موجودة</h1>
      <p className="lead">ربما تم نقل المنتج أو لم يعد متوفراً.</p>
      <Link href="/store" className="btn btn-gold">العودة إلى المتجر</Link>
    </section>
  );
}
