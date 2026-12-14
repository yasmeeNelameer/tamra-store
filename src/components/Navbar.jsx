import { useEffect, useRef, useState } from "react";
import "./tokens.css";
import "./Navbar.css";
import logo from "./logo.png";

const DEFAULT_LINKS = [
  { label: "الرئيسية", href: "/" },
  { label: "المنتجات", href: "/products" },
];

const DateIcon = () => (
  <svg width="30" height="30" viewBox="0 0 32 32" aria-hidden="true">
    <ellipse cx="16" cy="18" rx="8.5" ry="12" transform="rotate(-20 16 18)" fill="#6b3a22" />
    <path d="M11 13c2-3 5-4 8-3" stroke="#a8683d" strokeWidth="1.6" strokeLinecap="round" fill="none" />
    <path d="M19 6c1-2 3-3 5-3" stroke="#82966b" strokeWidth="2" strokeLinecap="round" fill="none" />
  </svg>
);
const MoonIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
       strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5Z" />
  </svg>
);
const SunIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
       strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </svg>
);

/**
 * Props:
 *  links        [{ label, href }]
 *  cartCount    عدد المنتجات في السلة (الشارة بتختفي لو 0)
 *  onCartClick  function
 *  logoSrc      مسار صورة اللوجو (لو مش موجودة بيظهر نص تمرة)
 *  activePath   لو بتستخدم react-router: ابعت useLocation().pathname
 */
export default function Navbar({
  links = DEFAULT_LINKS,
  cartCount = 0,
  onCartClick,
  logoSrc,
  activePath,
}) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [bump, setBump] = useState(false);
  const [dark, setDark] = useState(() => {
    try { return localStorage.getItem("tamra-theme") === "dark"; } catch { return false; }
  });
  const prevCount = useRef(cartCount);

  const path = activePath ?? (typeof window !== "undefined" ? window.location.pathname : "/");
  const isActive = (href) => (href === "/" ? path === "/" : path.startsWith(href));

  // Theme
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    try { localStorage.setItem("tamra-theme", dark ? "dark" : "light"); } catch {}
  }, [dark]);

  // Shadow + blur after scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Cart badge bump when an item is added
  useEffect(() => {
    if (cartCount > prevCount.current) {
      setBump(true);
      const t = setTimeout(() => setBump(false), 500);
      prevCount.current = cartCount;
      return () => clearTimeout(t);
    }
    prevCount.current = cartCount;
  }, [cartCount]);

  // Close mobile menu with Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`tnav ${scrolled ? "is-scrolled" : ""}`} dir="rtl">
      <a className="tnav__skip" href="#main">تخطي إلى المحتوى</a>

      <nav className="tnav__bar" aria-label="التنقل الرئيسي">
        <a href="/" className="tnav__brand" aria-label="تمرة - الصفحة الرئيسية">
          <img src={logoSrc ?? logo} alt="تمرة Tamra" />
        </a>

        <ul className="tnav__links">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className={`tnav__link ${isActive(l.href) ? "is-active" : ""}`}
                aria-current={isActive(l.href) ? "page" : undefined}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="tnav__actions">
          <button
            type="button"
            className="tnav__cart"
            onClick={onCartClick}
            aria-label={`سلة التمرة، ${cartCount} منتج`}
          >
            <span className="tnav__cart-icon">
              <DateIcon />
              {cartCount > 0 && (
                <span className={`tnav__badge ${bump ? "is-bump" : ""}`} aria-hidden="true">
                  {cartCount > 99 ? "99+" : cartCount}
                </span>
              )}
            </span>
            <span className="tnav__cart-label">سلة التمرة</span>
          </button>

          <button
            type="button"
            className="tnav__icon-btn"
            onClick={() => setDark((d) => !d)}
            aria-label={dark ? "التبديل للوضع الفاتح" : "التبديل للوضع الليلي"}
          >
            {dark ? <SunIcon /> : <MoonIcon />}
          </button>

          <button
            type="button"
            className={`tnav__icon-btn tnav__burger ${open ? "is-open" : ""}`}
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="tnav-drawer"
            aria-label={open ? "إغلاق القائمة" : "فتح القائمة"}
          >
            <span /><span /><span />
          </button>
        </div>
      </nav>

      <div id="tnav-drawer" className={`tnav__drawer ${open ? "is-open" : ""}`}>
        <ul>
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className={isActive(l.href) ? "is-active" : ""}
                onClick={() => setOpen(false)}
                tabIndex={open ? 0 : -1}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
