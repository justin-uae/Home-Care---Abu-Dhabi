import { useEffect } from "react"
import { useParams, Link } from "react-router-dom"
import { pages } from "../data/pages"
import { pagesAr } from "../data/pagesAr"
import EnquiryForm from "../components/EnquiryForm"
import { useLang, withLangPrefix } from "../i18n/useLang"

export default function ContentPage() {
  const { slug } = useParams()
  const { lang, t, kindLabel } = useLang()
  const source = lang === "ar" ? pagesAr : pages
  const p = source.find(x => x.slug === slug)

  useEffect(() => {
    if (!p) return
    document.title = `${p.title} | Home Care - Abu Dhabi`
    const meta = document.querySelector('meta[name="description"]')
    if (meta) meta.setAttribute("content", p.metaDescription)
  }, [p])

  if (!p) return (
    <div className={`pageWrap${lang === "ar" ? " arabic" : ""}`}>
      <h1>{t.contentPage.notFound}</h1>
      <Link to={withLangPrefix(lang, "/")}>{t.contentPage.returnHome}</Link>
    </div>
  )

  return <div className={`pageWrap${lang === "ar" ? " arabic" : ""}`}>
    <div className="pageHero">
      <span className="eyebrow">{kindLabel[p.kind]}</span>
      <h1>{p.title}</h1>
      <p>{p.summary}</p>
    </div>
    <div className="contentLayout">
      <article>
        <h2>{t.contentPage.understanding}</h2>
        {p.paragraphs.map((x, i) => <p key={i}>{x}</p>)}
        <div className="scope">
          <h2>{t.contentPage.scopeTitle}</h2>
          <p>{t.contentPage.scopeBody}</p>
        </div>
        <h2>{t.contentPage.questions}</h2>
        {p.faqs.map((f, i) => <details key={i}><summary>{f.q}</summary><p>{f.a}</p></details>)}
      </article>
      <aside>
        <EnquiryForm />
        <div className="sideCard">
          <h3>{t.contentPage.contact}</h3>
          <a href="tel:+971543523787">054 352 3787</a>
          <a href="https://wa.me/971543523787">{t.contentPage.whatsapp}</a>
          <a href="mailto:contact@homecareabudhabi.com">contact@homecareabudhabi.com</a>
        </div>
      </aside>
    </div>
  </div>
}
