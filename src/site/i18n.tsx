import { createContext, useCallback, useContext, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import type { L, Lang } from '@/data/content';

type Ctx = { lang: Lang; t: (l: L) => string; switchLang: () => void };
const LangCtx = createContext<Ctx>({ lang: 'ar', t: l => l.ar, switchLang: () => {} });

const META: Record<Lang, { title: string; desc: string; locale: string }> = {
  ar: {
    title: 'بغداد المستقبل AI | من بغداد نبني المستقبل',
    desc: 'شركة برمجيات من بغداد تطوّر حلول الذكاء الاصطناعي والأنظمة الرقمية: وكيل لواتساب، مسار للمدارس، كير كار لمراكز السيارات، سند للمكاتب، والذهبي للعيادات، ومواقع وتطبيقات حسب الطلب.',
    locale: 'ar_IQ',
  },
  en: {
    title: 'Baghdad Future AI | From Baghdad, we build the future',
    desc: 'A Baghdad software company building AI solutions and digital platforms: Wakeel for WhatsApp, Masar for schools, CareCar for car centers, Sanad for offices, Al-Thahabi for clinics, plus custom websites and apps.',
    locale: 'en_US',
  },
};

function initialLang(): Lang {
  try {
    const q = new URLSearchParams(window.location.search).get('lang');
    if (q === 'en' || q === 'ar') return q;
    const s = localStorage.getItem('bfai-lang');
    if (s === 'en' || s === 'ar') return s;
  } catch { /* storage unavailable */ }
  return 'ar';
}

function setMeta(selector: string, value: string) {
  document.querySelector(selector)?.setAttribute('content', value);
}

/** The section currently under the reading line, plus how far into it we are. */
function captureAnchor(): { id: string; ratio: number } | null {
  const line = window.innerHeight * 0.3;
  const sections = [...document.querySelectorAll<HTMLElement>('main [data-section]')];
  for (const s of sections) {
    const r = s.getBoundingClientRect();
    if (r.top <= line && r.bottom > line) return { id: s.id, ratio: (line - r.top) / r.height };
  }
  return null;
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(initialLang);
  const anchor = useRef<{ id: string; ratio: number } | null>(null);

  useLayoutEffect(() => {
    const html = document.documentElement;
    html.lang = lang;
    html.dir = lang === 'ar' ? 'rtl' : 'ltr';
    try { localStorage.setItem('bfai-lang', lang); } catch { /* noop */ }
    const m = META[lang];
    document.title = m.title;
    setMeta('meta[name="description"]', m.desc);
    setMeta('meta[property="og:title"]', m.title);
    setMeta('meta[property="og:description"]', m.desc);
    setMeta('meta[property="og:locale"]', m.locale);

    // Keep the reader on the same section after the text reflows in the other language.
    const a = anchor.current;
    anchor.current = null;
    if (a) {
      const el = document.getElementById(a.id);
      if (el) {
        const top = el.getBoundingClientRect().top + window.scrollY + el.offsetHeight * a.ratio - window.innerHeight * 0.3;
        window.scrollTo({ top, behavior: 'instant' as ScrollBehavior });
      }
    }
  }, [lang]);

  const switchLang = useCallback(() => {
    anchor.current = captureAnchor();
    setLang(l => (l === 'ar' ? 'en' : 'ar'));
  }, []);

  const value = useMemo<Ctx>(() => ({ lang, t: (l: L) => l[lang], switchLang }), [lang, switchLang]);
  return <LangCtx.Provider value={value}>{children}</LangCtx.Provider>;
}

export const useLang = () => useContext(LangCtx);
