import { Link } from "react-router-dom";
import {
  HeartHandshake,
  Home as HomeIcon,
  Accessibility,
  ShoppingBag,
  Users,
} from "lucide-react";
import EnquiryForm from "../components/EnquiryForm";
import { useLang, withLangPrefix } from "../i18n/useLang";

const cardIcons: Record<string, typeof Users> = {
  "elderly-companionship": HeartHandshake,
  "home-assistance": HomeIcon,
  "disability-support": Accessibility,
  "daily-living-help": ShoppingBag,
  "family-respite-support": Users,
};

export default function Home() {
  const { lang, t } = useLang();
  const p = (path: string) => withLangPrefix(lang, path);

  return (
    <>
      <section className="hero">
        <div className="heroCopy">
          <span className="eyebrow">{t.home.eyebrow}</span>
          <h1>{t.home.h1}</h1>
          <p>{t.home.intro}</p>
          <div className="actions">
            <Link className="primary" to={p("/services")}>
              {t.home.viewServices}
            </Link>
            <a className="secondary" href="https://wa.me/971543523787">
              {t.home.contactWhatsapp}
            </a>
          </div>
          <ul className="checks">
            {t.home.checks.map(c => <li key={c}>{c}</li>)}
          </ul>
        </div>
        <div className="heroImage">
          <img src="/banner.webp" alt={t.home.heroAlt} />
        </div>
      </section>
      <section className="serviceStrip">
        {t.home.cards.map(([title, desc, slug]) => {
          const Icon = cardIcons[slug];
          return (
            <Link to={p("/" + slug)} className="serviceCard" key={slug}>
              <span className="cardAccent" style={{ backgroundImage: `url(/service-${slug}.webp)` }} aria-hidden="true" />
              <Icon />
              <h3>{title}</h3>
              <p>{desc}</p>
            </Link>
          );
        })}
      </section>
      <section className="split">
        <div>
          <span className="eyebrow">{t.home.provideEyebrow}</span>
          <h2>{t.home.provideH2}</h2>
          <p>{t.home.provideP1}</p>
          <p>{t.home.provideP2}</p>
          <Link className="textLink" to={p("/home-care-vs-nursing-care")}>
            {t.home.provideLink}
          </Link>
        </div>
        <EnquiryForm />
      </section>
      <section className="area">
        <span className="eyebrow">{t.home.areaEyebrow}</span>
        <h2>{t.home.areaH2}</h2>
        <p>{t.home.areaP}</p>
        <Link className="primary" to={p("/locations")}>
          {t.home.areaCta}
        </Link>
      </section>
    </>
  );
}
