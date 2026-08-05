import { useLang } from "../i18n/useLang";

export default function Legal({ page }: { page: "privacy" | "terms" }) {
  const { lang, t } = useLang();
  const title = page === "privacy" ? t.legal.privacyTitle : t.legal.termsTitle;
  const doc = page === "privacy" ? t.legal.privacy : t.legal.terms;

  return (
    <div className={`pageWrap${lang === "ar" ? " arabic" : ""}`}>
      <div className="pageHero">
        <h1>{title}</h1>
        <p className="fine">{t.legal.lastUpdated}</p>
      </div>
      <article className="legal">
        <p>{doc.intro}</p>
        {doc.sections.map((section, i) => (
          <div key={i}>
            <h2>{section.h2}</h2>
            {section.body.map((p, j) => <p key={j}>{p}</p>)}
          </div>
        ))}
      </article>
    </div>
  );
}
