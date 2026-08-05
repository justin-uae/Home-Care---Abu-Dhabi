import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import WhatsAppIcon from "./WhatsAppIcon";
import { useLang, langFromPath } from "../i18n/useLang";

export default function Layout() {
  const { pathname } = useLocation();
  const { t } = useLang();
  useEffect(() => {
    const isArabic = langFromPath(pathname) === "ar";
    document.documentElement.lang = isArabic ? "ar" : "en";
    document.documentElement.dir = isArabic ? "rtl" : "ltr";
  }, [pathname]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  const whatsappUrl = "https://wa.me/971543523787?text=" + encodeURIComponent(t.whatsapp.prefill);

  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
      <a
        aria-label={t.whatsapp.label}
        className="whatsapp"
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        <WhatsAppIcon />
      </a>
      <Footer />
    </>
  );
}
