import EnquiryForm from "../components/EnquiryForm";
import { useLang } from "../i18n/useLang";

export default function Contact() {
  const { lang, t } = useLang();
  return (
    <div className={`pageWrap${lang === "ar" ? " arabic" : ""}`}>
      <div className="pageHero">
        <span className="eyebrow">{t.contact.eyebrow}</span>
        <h1>{t.contact.h1}</h1>
        <p>{t.contact.intro}</p>
      </div>
      <div className="contentLayout">
        <article>
          <h2>{t.contact.detailsTitle}</h2>
          <p><b>{t.contact.telephone}</b> <a href="tel:+971543523787">054 352 3787</a></p>
          <p><b>{t.contact.whatsapp}</b> <a href="https://wa.me/971543523787">+971 54 352 3787</a></p>
          <p><b>{t.contact.email}</b> <a href="mailto:contact@homecareabudhabi.com">contact@homecareabudhabi.com</a></p>
          <p><b>{t.contact.address}</b> <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(t.address)}`} target="_blank" rel="noopener noreferrer">{t.address}</a></p>
          <h2>{t.contact.beforeTitle}</h2>
          <p>{t.contact.beforeP}</p>
        </article>
        <aside>
          <EnquiryForm />
        </aside>
      </div>
    </div>
  );
}
