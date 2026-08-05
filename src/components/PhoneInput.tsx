import { useEffect, useMemo, useRef, useState } from "react"
import { countries } from "../data/countries"

const DEFAULT_ISO2 = "AE"

function flagEmoji(iso2: string): string {
  return iso2
    .toUpperCase()
    .replace(/./g, (c) => String.fromCodePoint(127397 + c.charCodeAt(0)))
}

interface Props {
  name: string
  required?: boolean
  searchPlaceholder: string
}

export default function PhoneInput({ name, required, searchPlaceholder }: Props) {
  const [iso2, setIso2] = useState(DEFAULT_ISO2)
  const [number, setNumber] = useState("")
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState("")
  const [dropdownStyle, setDropdownStyle] = useState<{ left?: number; right?: number; width: number }>({ width: 290 })
  const boxRef = useRef<HTMLDivElement>(null)

  function openDropdown() {
    const box = boxRef.current
    if (box) {
      const rect = box.getBoundingClientRect()
      const margin = 12
      const width = Math.min(290, window.innerWidth - margin * 2)
      const overflowsRight = rect.left + width > window.innerWidth - margin
      const overflowsLeft = rect.right - width < margin
      if (overflowsRight && !overflowsLeft) {
        setDropdownStyle({ right: 0, width })
      } else {
        setDropdownStyle({ left: 0, width })
      }
    }
    setOpen(true)
  }

  const country = countries.find((c) => c.iso2 === iso2) ?? countries.find((c) => c.iso2 === DEFAULT_ISO2)!

  // Best-effort: default the dial code to the visitor's country by IP. Falls
  // back to the UAE default silently if the lookup fails or is blocked.
  useEffect(() => {
    let cancelled = false
    fetch("https://get.geojs.io/v1/ip/country.json")
      .then((res) => res.json())
      .then((data) => {
        if (cancelled) return
        const code = typeof data?.country === "string" ? data.country.toUpperCase() : ""
        if (code && countries.some((c) => c.iso2 === code)) setIso2(code)
      })
      .catch(() => {})
    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    if (!open) return
    function onPointerDown(e: MouseEvent) {
      if (boxRef.current && !boxRef.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener("mousedown", onPointerDown)
    return () => document.removeEventListener("mousedown", onPointerDown)
  }, [open])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return countries
    return countries.filter((c) => c.name.toLowerCase().includes(q) || c.dialCode.includes(q))
  }, [query])

  const combined = number ? `+${country.dialCode} ${number}`.trim() : ""

  return (
    <div className="phoneInput" ref={boxRef}>
      <button
        type="button"
        className="phoneDial"
        onClick={() => (open ? setOpen(false) : openDropdown())}
        aria-expanded={open}
        aria-haspopup="listbox"
      >
        <span className="flag">{flagEmoji(country.iso2)}</span>
        <span>+{country.dialCode}</span>
      </button>
      <input
        className="phoneNumber"
        type="tel"
        inputMode="tel"
        autoComplete="tel-national"
        required={required}
        value={number}
        onChange={(e) => setNumber(e.target.value.replace(/[^\d\s-]/g, ""))}
      />
      <input type="hidden" name={name} value={combined} />
      {open && (
        <div
          className="phoneDropdown"
          role="listbox"
          style={{
            left: dropdownStyle.left,
            right: dropdownStyle.right,
            width: dropdownStyle.width,
          }}
        >
          <input
            className="phoneSearch"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
            placeholder={searchPlaceholder}
            autoFocus
          />
          <ul>
            {filtered.map((c) => (
              <li key={c.iso2}>
                <button
                  type="button"
                  onClick={() => {
                    setIso2(c.iso2)
                    setOpen(false)
                    setQuery("")
                  }}
                >
                  <span className="flag">{flagEmoji(c.iso2)}</span>
                  <span className="cName">{c.name}</span>
                  <span className="cCode">+{c.dialCode}</span>
                </button>
              </li>
            ))}
            {filtered.length === 0 && <li className="cEmpty">—</li>}
          </ul>
        </div>
      )}
    </div>
  )
}
