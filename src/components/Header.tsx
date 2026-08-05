import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, Phone, X } from "lucide-react";
import { useState } from "react";
import { useLang, otherLangPath, withLangPrefix } from "../i18n/useLang";

export default function Header() {
  const [o, setO] = useState(false);
  const { pathname } = useLocation();
  const { lang, t } = useLang();
  const switchPath = otherLangPath(pathname);

  const nav: [string, string][] = [
    [withLangPrefix(lang, "/"), t.nav.home],
    [withLangPrefix(lang, "/services"), t.nav.services],
    [withLangPrefix(lang, "/guides"), t.nav.guides],
    [withLangPrefix(lang, "/locations"), t.nav.locations],
    [withLangPrefix(lang, "/resources"), t.nav.resources],
    [withLangPrefix(lang, "/about"), t.nav.about],
    [withLangPrefix(lang, "/contact"), t.nav.contact],
  ];

  return (
    <>
      <div className="notice">{t.header.notice}</div>
      <header>
        <Link className="brand" to={withLangPrefix(lang, "/")}>
          <img className="mark" src="/logo-header.png" alt="Home Care - Abu Dhabi logo" width={60} height={60} />
          <span className="brandText">
            <span className="brandTitle">
              <span className="t1">Home</span> <span className="t2">Care</span>
            </span>
            <small>
              <i className="line" />Abu Dhabi<i className="line" />
            </small>
            <em className="navTagline">
              <i className="line" />{t.tagline}<i className="line" />
            </em>
          </span>
        </Link>
        <nav>
          {nav.map(([u, l]) => (
            <NavLink key={u} to={u} end={u === "/" || u === "/ar"}>
              {l}
            </NavLink>
          ))}
        </nav>
        <Link
          className="langSwitch"
          to={switchPath}
          aria-label={lang === "ar" ? "Switch to English" : "التبديل إلى العربية"}
        >
          {t.header.switchTo}
        </Link>
        <a className="headerCall" href="tel:+971543523787">
          <Phone size={17} />
          054 352 3787
        </a>
        <button className="menu" onClick={() => setO(!o)}>
          {o ? <X /> : <Menu />}
        </button>
        {o && (
          <div className="mobileNav">
            {nav.map(([u, l]) => (
              <Link onClick={() => setO(false)} key={u} to={u}>
                {l}
              </Link>
            ))}
            <Link className="langSwitch" onClick={() => setO(false)} to={switchPath}>
              {t.header.switchTo}
            </Link>
          </div>
        )}
      </header>
    </>
  );
}
