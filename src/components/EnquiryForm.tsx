import { useEffect, useRef, useState } from "react"
import { useLang } from "../i18n/useLang"
import PhoneInput from "./PhoneInput"

declare global {
  interface Window {
    grecaptcha?: {
      render: (container: HTMLElement, params: Record<string, unknown>) => number
      reset: (id?: number) => void
      getResponse: (id?: number) => string
    }
    __onRecaptchaLoad?: () => void
  }
}

const RECAPTCHA_SITE_KEY = import.meta.env.VITE_RECAPTCHA_SITE_KEY ?? ""

function ordinal(day: number): string {
  if (day >= 11 && day <= 13) return `${day}th`
  switch (day % 10) {
    case 1: return `${day}st`
    case 2: return `${day}nd`
    case 3: return `${day}rd`
    default: return `${day}th`
  }
}

// en: "3rd August Monday 2026" · ar: "3 أغسطس الاثنين 2026"
function formatEnquiryDate(date: Date, lang: "en" | "ar"): string {
  if (lang === "ar") {
    const month = date.toLocaleDateString("ar-AE", { month: "long" })
    const weekday = date.toLocaleDateString("ar-AE", { weekday: "long" })
    return `${date.getDate()} ${month} ${weekday} ${date.getFullYear()}`
  }
  const day = ordinal(date.getDate())
  const month = date.toLocaleDateString("en-GB", { month: "long" })
  const weekday = date.toLocaleDateString("en-GB", { weekday: "long" })
  return `${day} ${month} ${weekday} ${date.getFullYear()}`
}

type Status = "idle" | "submitting" | "success" | "error"

export default function EnquiryForm() {
  const { lang, t } = useLang()
  const recaptchaBox = useRef<HTMLDivElement>(null)
  const recaptchaWidgetId = useRef<number | null>(null)
  const formRef = useRef<HTMLFormElement>(null)
  const [status, setStatus] = useState<Status>("idle")
  const [message, setMessage] = useState("")
  const [resetCount, setResetCount] = useState(0)

  useEffect(() => {
    if (!RECAPTCHA_SITE_KEY) return

    function renderWidget() {
      if (recaptchaBox.current && window.grecaptcha && recaptchaWidgetId.current === null) {
        // The "normal" widget is a fixed 304px wide, which overflows narrow
        // phone screens — fall back to the official 164px "compact" size there.
        const size = window.innerWidth <= 480 ? "compact" : "normal"
        recaptchaWidgetId.current = window.grecaptcha.render(recaptchaBox.current, {
          sitekey: RECAPTCHA_SITE_KEY,
          size,
        })
      }
    }

    if (window.grecaptcha) {
      renderWidget()
      return
    }

    window.__onRecaptchaLoad = renderWidget
    const existing = document.getElementById("recaptcha-api")
    if (!existing) {
      const script = document.createElement("script")
      script.id = "recaptcha-api"
      script.src = "https://www.google.com/recaptcha/api.js?onload=__onRecaptchaLoad&render=explicit"
      script.async = true
      script.defer = true
      document.head.appendChild(script)
    }
  }, [])

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (status === "submitting") return

    const form = formRef.current
    if (!form) return
    const data = new FormData(form)

    // Honeypot: if a bot filled the hidden field, quietly pretend success.
    if (data.get("hp_field")) {
      setStatus("success")
      setMessage(t.form.successFallback(formatEnquiryDate(new Date(), lang)))
      form.reset()
      setResetCount((c) => c + 1)
      return
    }

    if (!data.get("privacy")) {
      setStatus("error")
      setMessage(t.form.errPrivacy)
      return
    }

    const recaptchaToken = window.grecaptcha && recaptchaWidgetId.current !== null
      ? window.grecaptcha.getResponse(recaptchaWidgetId.current)
      : ""
    if (RECAPTCHA_SITE_KEY && !recaptchaToken) {
      setStatus("error")
      setMessage(t.form.errRecaptcha)
      return
    }

    setStatus("submitting")
    setMessage("")

    try {
      const res = await fetch("/submit.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          telephone: data.get("telephone"),
          area: data.get("area"),
          service: data.get("service"),
          message: data.get("message"),
          privacy: Boolean(data.get("privacy")),
          hp_field: data.get("hp_field"),
          recaptchaToken,
          lang,
        }),
      })
      const result = await res.json().catch(() => ({ success: false, message: t.form.errGeneric }))

      if (res.ok && result.success) {
        setStatus("success")
        setMessage(result.message || t.form.successFallback(formatEnquiryDate(new Date(), lang)))
        form.reset()
        setResetCount((c) => c + 1)
        if (window.grecaptcha && recaptchaWidgetId.current !== null) window.grecaptcha.reset(recaptchaWidgetId.current)
      } else {
        setStatus("error")
        setMessage(result.message || t.form.errGeneric)
        if (window.grecaptcha && recaptchaWidgetId.current !== null) window.grecaptcha.reset(recaptchaWidgetId.current)
      }
    } catch {
      setStatus("error")
      setMessage(t.form.errNetwork)
    }
  }

  return (
    <form className="enquiry" ref={formRef} onSubmit={onSubmit}>
      <h3>{t.form.heading}</h3>

      <input type="text" name="hp_field" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />

      <label>{t.form.name}<input name="name" required /></label>
      <label>{t.form.telephone}<PhoneInput key={resetCount} name="telephone" required searchPlaceholder={t.form.searchCountry} /></label>
      <div className="formGrid">
        <label>{t.form.email}<input name="email" type="email" /></label>
        <label>{t.form.area}<input name="area" /></label>
      </div>
      <label>{t.form.service}
        <select name="service" defaultValue="">
          <option value="" disabled>{t.form.serviceDefault}</option>
          {t.form.serviceOptions.map(option => <option key={option}>{option}</option>)}
        </select>
      </label>
      <label>{t.form.message}<textarea name="message" rows={4} /></label>

      <label className="consent">
        <input type="checkbox" name="privacy" required />
        <span>{t.form.consentPrefix}<a href={lang === "ar" ? "/ar/privacy-policy" : "/privacy-policy"}>{t.form.consentLink}</a>{t.form.consentSuffix}</span>
      </label>

      {RECAPTCHA_SITE_KEY && <div className="recaptchaBox" ref={recaptchaBox} />}

      <button type="submit" disabled={status === "submitting"}>
        {status === "submitting" ? t.form.sending : t.form.send}
      </button>

      {status === "success" && <p className="formNotice success">{message}</p>}
      {status === "error" && <p className="formNotice error">{message}</p>}

      <p className="fine">{t.form.fine}</p>
    </form>
  )
}
