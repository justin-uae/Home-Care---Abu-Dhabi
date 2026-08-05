import EnquiryForm from "../components/EnquiryForm";
import { useLang } from "../i18n/useLang";

export default function About() {
  const { lang, t } = useLang();
  return (
    <div className={`pageWrap${lang === "ar" ? " arabic" : ""}`}>
      <div className="pageHero">
        <span className="eyebrow">{t.about.eyebrow}</span>
        <h1>{t.about.h1}</h1>
        <p>{t.about.intro}</p>
      </div>
      <div className="contentLayout">
        <article>
          <h2>{t.about.h2a}</h2>
          <p>{t.about.p1}</p>
          <p>{t.about.p2}</p>
          <h2>{t.about.h2b}</h2>
          <p>{t.about.p3}</p>
        </article>
        <aside>
          <EnquiryForm />
        </aside>
      </div>
    </div>
  );
}
