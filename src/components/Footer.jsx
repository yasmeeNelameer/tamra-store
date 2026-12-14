import "./tokens.css";
import "./Footer.css";

const Icon = ({ children }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
       strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

const DEFAULT_LINKS = [
  { label: "الصفحة الرئيسية", href: "/" },
  { label: "جميع المنتجات الصحية", href: "/products" },
  { label: "سلة المشتريات", href: "/cart" },
  { label: "صندوق المدارس للأطفال", href: "/school-box" },
];

/**
 * Props:
 *  links             روابط العمود الأوسط [{ label, href }]
 *  showSampleNotice  تنويه Sample Data — اقفله (false) قبل الإطلاق
 */
export default function Footer({ links = DEFAULT_LINKS, showSampleNotice = true }) {
  return (
    <footer className="tfoot" dir="rtl">
      <div className="tfoot__inner">
        <section className="tfoot__brand" aria-labelledby="tfoot-brand">
          <a href="/" className="tfoot__logo" id="tfoot-brand">
            <span className="tfoot__mark" aria-hidden="true">ت</span>
            <span>تمرة</span>
          </a>
          <p>
            سناك صحي ومخبوزات بالتمر بدون سكر مضاف. نحرص على تقديم أفضل الوجبات
            الخفيفة الطبيعية المحضرة من تمر المجدول الفاخر والمكسرات بدون إضافة
            أي سكر مكرر.
          </p>
          <p className="tfoot__badge">
            <Icon>
              <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" />
            </Icon>
            طبيعي 100% • خالي من المواد الحافظة • بدون سكر مضاف
          </p>
        </section>

        <nav className="tfoot__col" aria-labelledby="tfoot-links">
          <h2 id="tfoot-links">روابط سريعة</h2>
          <ul>
            {links.map((l) => (
              <li key={l.href}><a href={l.href}>{l.label}</a></li>
            ))}
          </ul>
        </nav>

        <section className="tfoot__col" aria-labelledby="tfoot-ship">
          <h2 id="tfoot-ship">الشحن والضمان</h2>
          <ul className="tfoot__facts">
            <li>
              <Icon><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21Z" /><circle cx="12" cy="9.5" r="2.5" /></Icon>
              شحن سريع لجميع محافظات جمهورية مصر العربية (27 محافظة).
            </li>
            <li>
              <Icon><path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3Z" /><path d="m9 12 2 2 4-4" /></Icon>
              الدفع عند الاستلام مع ضمان مراجعة جودة المنتجات قبل الدفع.
            </li>
          </ul>

          {showSampleNotice && (
            <aside className="tfoot__notice">
              <strong>تنويه تجريبي (Sample Data):</strong>
              جميع البيانات المعروضة في هذا الموقع من أسعار وقيم غذائية ومكونات
              هي بيانات تجريبية لأغراض العرض والتطوير فقط.
            </aside>
          )}
        </section>
      </div>

      <div className="tfoot__bottom">
        <p>© {new Date().getFullYear()} تمرة (Tamra). جميع الحقوق محفوظة.</p>
        <p>
          صُنع بشغف للأكل الصحي النظيف
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 21s-8-5.4-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.6-8 11-8 11Z" />
          </svg>
        </p>
      </div>
    </footer>
  );
}
