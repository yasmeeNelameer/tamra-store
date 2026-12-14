import { useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

export default function App() {
  const [cartCount, setCartCount] = useState(0);

  return (
    <>
      <Navbar cartCount={cartCount} onCartClick={() => alert("هنا هتفتح السلة")} />

      <main id="main" style={{ minHeight: "70vh", padding: 40 }}>
        {/* مكان باقي الصفحات: الهيرو + كروت المنتجات */}
        <button onClick={() => setCartCount((c) => c + 1)}>أضف للسلة (تجربة)</button>
      </main>

      <Footer showSampleNotice={true} />
    </>
  );
}
