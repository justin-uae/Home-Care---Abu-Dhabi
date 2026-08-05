import { pages } from "../data/pages";
import { pagesAr } from "../data/pagesAr";
import { Link } from "react-router-dom";
import { useLang, withLangPrefix } from "../i18n/useLang";

export default function Listing({ kind }: { kind: string }) {
  const { lang, t, kindLabel } = useLang();
  const source = lang === "ar" ? pagesAr : pages;
  const list = source.filter(p => p.kind === kind);

  return (
    <div className={`pageWrap${lang === "ar" ? " arabic" : ""}`}>
      <div className="pageHero">
        <span className="eyebrow">{t.listing.eyebrow}</span>
        <h1>{t.listing.titles[kind]}</h1>
        <p>{t.listing.intro}</p>
      </div>
      <div className="cardGrid">
        {list.map(p => (
          <Link className="articleCard" key={p.slug} to={withLangPrefix(lang, "/" + p.slug)}>
            <span>{kindLabel[p.kind]}</span>
            <h2>{p.title}</h2>
            <p>{p.summary}</p>
            <b>{t.listing.readPage}</b>
          </Link>
        ))}
      </div>
    </div>
  );
}
