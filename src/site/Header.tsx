import { useState } from 'react';
import { LINKS, WA_MESSAGES, waLink } from '@/data/landingData';
import { ArrowUpLeft, Menu, X } from 'lucide-react';
import { BrandMark } from './icons';

const NAV = [
  { href: '#workspace', label: 'جرّب مباشرة', long: 'جرّب النظام مباشرة' },
  { href: '#systems', label: 'الأنظمة', long: 'الأنظمة الجاهزة' },
  { href: '#pricing', label: 'الباقات', long: 'الباقات' },
  { href: '#founder', label: 'المؤسس', long: 'عن المؤسس' },
  { href: '#academy', label: 'الأكاديمية', long: 'الأكاديمية المجانية' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="bf-navbar">
      <div className="bf-container">
        <div className="bf-nav-shell">
          <a href="#top" className="bf-brand" aria-label="بغداد المستقبل AI — أعلى الصفحة">
            <BrandMark />
            <span>بغداد المستقبل AI</span>
          </a>

          <nav className="bf-nav-links" aria-label="أقسام الصفحة">
            {NAV.map(l => <a key={l.href} href={l.href}>{l.label}</a>)}
          </nav>

          <div className="bf-nav-right">
            <a href={LINKS.virtualHQ} target="_blank" rel="noopener noreferrer" className="bf-hq-link">
              المقر الافتراضي <ArrowUpLeft aria-hidden="true" />
            </a>
            <a href={waLink(WA_MESSAGES.wakeelDemo)} target="_blank" rel="noopener noreferrer" className="bf-btn bf-btn-beam">
              <span className="bf-btn-beam-inner">جرّب 3 أيام مجاناً</span>
            </a>
            <button
              type="button"
              className="bf-menu-btn"
              aria-expanded={open}
              aria-controls="bf-mobile-menu"
              aria-label={open ? 'إغلاق القائمة' : 'فتح القائمة'}
              onClick={() => setOpen(v => !v)}
            >
              {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            </button>
          </div>
        </div>

        <nav id="bf-mobile-menu" className={`bf-mobile-menu${open ? ' is-open' : ''}`} aria-label="القائمة" hidden={!open}>
          {NAV.map(l => <a key={l.href} href={l.href} onClick={close}>{l.long}</a>)}
          <a href={LINKS.virtualHQ} target="_blank" rel="noopener noreferrer" onClick={close}>المقر الافتراضي ↗</a>
        </nav>
      </div>
    </header>
  );
}
