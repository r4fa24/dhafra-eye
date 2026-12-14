import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import arDictionary from './i18n-ar.json';

export type Lang = 'en' | 'ar';
const STORAGE_KEY = 'dhafra-eye-lang';
const dictionary: Record<string, string> = arDictionary as Record<string, string>;
const runtime: Record<string, string> = {};
let currentLang: Lang = 'en';

/** Adds Arabic text for content managed in the administration portal. */
export function registerArabic(en: string | undefined | null, ar: string | undefined | null) {
  if (en && ar) runtime[en] = ar;
}
/** Sets the language used while rendering on the server for this request. */
export function setRenderLang(lang: Lang) { currentLang = lang; }
/** Translate an English source string into the active language. Falls back to English. */
export function t(en: string | null | undefined, vars?: Record<string, string | number>): string {
  if (en === null || en === undefined) return '';
  let text = currentLang === 'ar' ? runtime[en] ?? dictionary[en] ?? en : en;
  if (vars) for (const [key, value] of Object.entries(vars)) text = text.replaceAll(`{${key}}`, String(value));
  return text;
}
export const isArabic = () => currentLang === 'ar';
export const formatNumber = (value: number) => new Intl.NumberFormat(currentLang === 'ar' ? 'ar-AE-u-nu-latn' : 'en-AE').format(value);

const LangContext = createContext<{ lang: Lang; setLang: (lang: Lang) => void }>({ lang: 'en', setLang: () => {} });
export function LanguageProvider({ children, initialLang = 'en' }: { children: ReactNode; initialLang?: Lang }) {
  const [lang, setLangState] = useState<Lang>(initialLang);
  currentLang = lang;
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);
  const setLang = (next: Lang) => {
    window.localStorage.setItem(STORAGE_KEY, next);
    document.cookie = `dhafra-lang=${next}; path=/; max-age=31536000; SameSite=None; Secure`;
    setLangState(next);
  };
  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>;
}
/** Subscribe a component to language changes; returns the active language. */
export const useLang = () => useContext(LangContext);

export function LanguageSwitcher({ className = '' }: { className?: string }) {
  const { lang, setLang } = useLang();
  return <div className={`lang-switch ${className}`} role="group" aria-label={lang === 'ar' ? 'اختيار اللغة' : 'Choose language'}>
    <button type="button" aria-pressed={lang === 'en'} onClick={() => setLang('en')} lang="en">EN</button>
    <button type="button" aria-pressed={lang === 'ar'} onClick={() => setLang('ar')} lang="ar">عربي</button>
  </div>;
}
