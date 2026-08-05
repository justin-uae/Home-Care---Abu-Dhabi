import { Baby, Check, HandHeart, HomeIcon, ShoppingBag, UserRoundCheck, Users, Utensils } from 'lucide-react'
import EnquiryForm from '../components/EnquiryForm'
import { useLang } from '../i18n/useLang'

const categoryIcons = [Users, HomeIcon, UserRoundCheck, Baby, HandHeart, Utensils]

export default function Services() {
  const { lang, t } = useLang()
  return (
    <div className={lang === "ar" ? "arabic" : undefined}>
      <section className="bg-brand-50 py-20">
        <div className="container-page">
          <h1 className="text-5xl font-bold text-slate-950">{t.services.h1}</h1>
          <p className="section-copy">{t.services.intro}</p>
        </div>
      </section>
      <section className="container-page py-20">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {t.services.categories.map(([title, items], i) => {
            const Icon = categoryIcons[i] as typeof ShoppingBag
            return (
              <div className="card" key={title}>
                <Icon className="text-brand-700" />
                <h2 className="mt-4 text-2xl font-bold">{title}</h2>
                <ul className="mt-5 space-y-3">
                  {items.map(x => (
                    <li className="flex gap-2 text-slate-600" key={x}>
                      <Check size={18} className="mt-1 text-brand-600" />
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
        <div className="mt-14 rounded-3xl border border-amber-200 bg-amber-50 p-7">
          <h3 className="text-xl font-bold text-amber-950">{t.services.excludedTitle}</h3>
          <p className="mt-3 leading-7 text-amber-900">{t.services.excludedBody}</p>
        </div>
      </section>
      <section className="bg-sand py-20">
        <div className="container-page grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="section-title">{t.services.formEyebrow}</h2>
            <p className="section-copy">{t.services.formP}</p>
          </div>
          <EnquiryForm />
        </div>
      </section>
    </div>
  )
}
