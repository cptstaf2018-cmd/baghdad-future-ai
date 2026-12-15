import { useEffect, useState } from 'react';
import { LINKS, WA_MESSAGES, waLink } from '@/data/landingData';
import { BuildingIcon, LogoMark, WhatsAppIcon } from './icons';

const NAV = [
  { href: '#systems', label: 'الأنظمة الجاهزة' },
  { href: '#work', label: 'أعمالنا' },
  { href: '#academy', label: 'الأكاديمية المجانية' },
  { href: '#founder', label: 'عن المؤسس' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`bf-header${scrolled || open ? ' is-solid' : ''}`}>
      <div className="bf-wrap bf-bar">
        <a className="bf-logo" href="#top" aria-label="بغداد المستقبل AI — الصفحة الرئيسية">
          <LogoMark />
          <span>بغداد المستقبل <b>AI</b></span>
        </a>

        <nav className="bf-nav" aria-label="أقسام الصفحة">
          {NAV.map(l => <a key={l.href} href={l.href}>{l.label}</a>)}
        </nav>

        <div className="bf-bar-acts">
          <a className="bf-hq" href={LINKS.virtualHQ} target="_blank" rel="noopener noreferrer" title="المقر الافتراضي">
            <BuildingIcon /><span>المقر الافتراضي</span>
          </a>
          <a className="bf-btn bf-btn-wa bf-btn-sm bf-bar-cta" href={waLink(WA_MESSAGES.general)} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon /><span className="bf-cta-long">جرّب مجاناً عبر واتساب</span><span className="bf-cta-short">جرّب مجاناً</span>
          </a>
          <button
            className="bf-burger"
            type="button"
            aria-expanded={open}
            aria-controls="bf-drawer"
            aria-label={open ? 'إغلاق القائمة' : 'فتح القائمة'}
            onClick={() => setOpen(v => !v)}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      <nav id="bf-drawer" className={`bf-drawer${open ? ' is-open' : ''}`} aria-label="القائمة" hidden={!open}>
        {NAV.map(l => <a key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>)}
        <a href={LINKS.virtualHQ} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>
          المقر الافتراضي ↗
        </a>
      </nav>
    </header>
  );
}
