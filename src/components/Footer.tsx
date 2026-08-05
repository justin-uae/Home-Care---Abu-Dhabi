import { Link } from "react-router-dom";
import { useLang, withLangPrefix } from "../i18n/useLang";

export default function Footer() {
  const { lang, t } = useLang();
  const p = (path: string) => withLangPrefix(lang, path);

  return (
    <footer>
      <div className="footerGrid">
        <div>
          <h3>Home Care - Abu Dhabi</h3>
          <p className="tagline">{t.tagline}</p>
          <p>{t.footer.description}</p>
          <p className="fine">{t.footer.disclaimer}</p>
        </div>
        <div>
          <h4>{t.footer.explore}</h4>
          <Link to={p("/services")}>{t.nav.services}</Link>
          <Link to={p("/guides")}>{t.nav.guides}</Link>
          <Link to={p("/locations")}>{t.nav.locations}</Link>
          <Link to={p("/resources")}>{t.nav.resources}</Link>
        </div>
        <div>
          <h4>{t.footer.contact}</h4>
          <a href="tel:+971543523787">054 352 3787</a>
          <a href="https://wa.me/971543523787">WhatsApp: +971 54 352 3787</a>
          <a href="mailto:contact@homecareabudhabi.com">contact@homecareabudhabi.com</a>
          <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(t.address)}`} target="_blank" rel="noopener noreferrer">{t.address}</a>
        </div>
      </div>
      <div className="footerBottom">
        <span>{t.footer.copyright}</span>
        <span>
          <Link to={p("/privacy-policy")}>{t.footer.privacy}</Link> · <Link to={p("/terms")}>{t.footer.terms}</Link>
        </span>
      </div>
    </footer>
  );
}
