import { CONTACT, LINKS, NAV, SOCIALS, waLink } from '@/data/content';
import { useLang } from './i18n';
import { LogoMark, WhatsAppIcon } from './icons';
import { socialIcons } from './socials';

export function Footer() {
  const { t } = useLang();
  return (
    <footer className="bf-footer" id="contact">
      <div className="bf-wrap bf-footer-contact">
        <a className="bf-btn bf-btn-mint" href={waLink(t({ ar: 'السلام عليكم، أحب أتكلم وياكم عن مشروع.', en: 'Hello, I would like to talk about a project.' }))} target="_blank" rel="noopener">
          <WhatsAppIcon />{t({ ar: 'تواصل معنا على واتساب', en: 'Chat with us on WhatsApp' })}
        </a>
        <a className="bf-phone-link" href={`tel:+${CONTACT.whatsApp}`} dir="ltr">{CONTACT.whatsAppDisplay}</a>
        <dl className="bf-footer-addr">
          <div><dt>{t({ ar: 'المقر', en: 'Office' })}</dt><dd>{t(CONTACT.address)}</dd></div>
          <div><dt>{t({ ar: 'الفرع', en: 'Branch' })}</dt><dd>{t(CONTACT.branch)}</dd></div>
        </dl>
      </div>
      <div className="bf-wrap bf-footer-in">
        <a href="#top" className="bf-brand">
          <LogoMark /><span>{t({ ar: 'بغداد المستقبل', en: 'Baghdad Future' })} <b>AI</b></span>
        </a>
        <nav aria-label={t({ ar: 'روابط التذييل', en: 'Footer links' })}>
          <ul className="bf-footer-links">
            {NAV.map(n => <li key={n.id}><a href={`#${n.id}`}>{t(n.label)}</a></li>)}
          </ul>
        </nav>
        <ul className="bf-socials" aria-label={t({ ar: 'حساباتنا', en: 'Our accounts' })}>
          {SOCIALS.map(s => (
            <li key={s.label}><a href={s.href} target="_blank" rel="noopener" aria-label={s.label}>{socialIcons[s.label]}</a></li>
          ))}
        </ul>
        <p className="bf-legal">
          <span>© 2026 {t({ ar: 'بغداد المستقبل للذكاء الاصطناعي', en: 'Baghdad Future AI' })}</span>
          <a href={LINKS.privacy}>{t({ ar: 'سياسة الخصوصية', en: 'Privacy' })}</a>
          <a href={LINKS.terms}>{t({ ar: 'الشروط', en: 'Terms' })}</a>
        </p>
      </div>
    </footer>
  );
}
