import { useLocation } from "react-router-dom";
import { strings, kindLabel, type Lang } from "./strings";

export function langFromPath(pathname: string): Lang {
  return pathname === "/ar" || pathname.startsWith("/ar/") ? "ar" : "en";
}

export function useLang() {
  const { pathname } = useLocation();
  const lang = langFromPath(pathname);
  return { lang, t: strings[lang], kindLabel: kindLabel[lang] };
}

export function withLangPrefix(lang: Lang, path: string): string {
  if (lang === "en") return path;
  return path === "/" ? "/ar" : `/ar${path}`;
}

// Given the current pathname, returns the equivalent path in the other language.
export function otherLangPath(pathname: string): string {
  if (pathname === "/ar" || pathname.startsWith("/ar/")) {
    const base = pathname.slice(3);
    return base === "" ? "/" : base;
  }
  return withLangPrefix("ar", pathname);
}
