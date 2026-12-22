import { useEffect, useRef, useState } from 'react';
import { NAV } from '@/data/content';
import { useLang } from './i18n';
import { LogoMark } from './icons';

function useActiveSection(ids: string[]) {
  const [active, setActive] = useState('');
  useEffect(() => {
    const els = ids.map(id => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id); }),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, [ids]);
  return active;
}

const IDS = NAV.map(n => n.id);

export default function Nav() {
  const { t, lang, switchLang } = useLang();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection(IDS);
  const menuRef = useRef<HTMLDivElement>(null);
  const burgerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    menuRef.current?.querySelector<HTMLElement>('a, button')?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setOpen(false); return; }
      if (e.key !== 'Tab' || !menuRef.current) return;
      const items = [...menuRef.current.querySelectorAll<HTMLElement>('a, button')];
      const first = items[0], last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
      burgerRef.current?.focus();
    };
  }, [open]);

  const otherLang = lang === 'ar' ? 'EN' : 'ع';
  const otherLabel = lang === 'ar' ? 'Switch to English' : 'التبديل إلى العربية';
  const contact = { ar: 'تواصل معنا', en: 'Contact us' };

  return (
    <header className={`bf-nav${solid ? ' is-solid' : ''}`}>
      <div className="bf-wrap bf-nav-bar">
        <a href="#top" className="bf-brand">
          <LogoMark className="bf-logo" />
          <span>{t({ ar: 'بغداد المستقبل', en: 'Baghdad Future' })}<b>AI</b></span>
        </a>

        <nav className="bf-nav-links" aria-label={t({ ar: 'الأقسام', en: 'Sections' })}>
          {NAV.map(n => (
            <a key={n.id} href={`#${n.id}`} aria-current={active === n.id ? 'location' : undefined} className={active === n.id ? 'is-active' : undefined}>
              {t(n.label)}
            </a>
          ))}
        </nav>

        <div className="bf-nav-end">
          <button type="button" className="bf-lang" onClick={switchLang} aria-label={`${otherLang} — ${otherLabel}`} lang={lang === 'ar' ? 'en' : 'ar'}>
            {otherLang}
          </button>
          <a href="#contact" className="bf-btn bf-btn-mint bf-btn-sm">{t(contact)}</a>
          <button
            ref={burgerRef}
            type="button"
            className="bf-burger"
            aria-expanded={open}
            aria-controls="bf-menu"
            aria-label={t({ ar: 'فتح القائمة', en: 'Open menu' })}
            onClick={() => setOpen(true)}
          >
            <span /><span />
          </button>
        </div>
      </div>

      {open && (
        <div id="bf-menu" className="bf-menu" role="dialog" aria-modal="true" aria-label={t({ ar: 'القائمة', en: 'Menu' })} ref={menuRef}>
          <div className="bf-wrap bf-menu-top">
            <span className="bf-brand"><LogoMark className="bf-logo" /><span>{t({ ar: 'بغداد المستقبل', en: 'Baghdad Future' })}<b>AI</b></span></span>
            <button type="button" className="bf-menu-close" onClick={() => setOpen(false)} aria-label={t({ ar: 'إغلاق القائمة', en: 'Close menu' })}>
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
            </button>
          </div>
          <nav className="bf-wrap bf-menu-links" aria-label={t({ ar: 'الأقسام', en: 'Sections' })}>
            {NAV.map((n, i) => (
              <a key={n.id} href={`#${n.id}`} onClick={() => setOpen(false)} style={{ animationDelay: `${60 + i * 45}ms` }}>
                <small>0{i + 1}</small>{t(n.label)}
              </a>
            ))}
            <a href="#contact" onClick={() => setOpen(false)} style={{ animationDelay: `${60 + NAV.length * 45}ms` }}><small>0{NAV.length + 1}</small>{t(contact)}</a>
          </nav>
          <div className="bf-wrap bf-menu-foot">
            <button type="button" className="bf-lang bf-lang-lg" onClick={() => { setOpen(false); switchLang(); }} lang={lang === 'ar' ? 'en' : 'ar'}>
              {lang === 'ar' ? 'English' : 'العربية'}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
