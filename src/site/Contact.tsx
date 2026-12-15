import { CONTACT, LINKS, NAV, SOCIALS, waLink } from '@/data/content';
import { useLang } from './i18n';
import { LogoMark, WhatsAppIcon, ArrowIcon } from './icons';
import { socialIcons } from './socials';

export function Contact() {
  const { t } = useLang();
  return (
    <section className="bf-sec bf-contact" id="contact" data-section aria-labelledby="bf-contact-title">
      <div className="bf-wrap" data-reveal>
        <p className="bf-eyebrow">{t({ ar: 'تواصل معنا', en: 'Contact' })}</p>
        <h2 id="bf-contact-title">
          <span className="bf-line">{t({ ar: 'لديك فكرة؟', en: 'Have an idea?' })}</span>
          <span className="bf-line bf-mint">{t({ ar: 'لنحوّلها إلى منتج.', en: 'Let’s turn it into a product.' })}</span>
        </h2>
        <p className="bf-lead">{t({ ar: 'حدثنا عن مشروعك، ودعنا نكتشف كيف يمكن للتقنية أن تساعدك على تحقيقه.', en: 'Tell us about your project, and let’s discover how technology can help you achieve it.' })}</p>
        <div className="bf-contact-row">
          <a className="bf-btn bf-btn-mint bf-btn-lg" href={waLink(t({ ar: 'السلام عليكم، عندي فكرة مشروع وأحب أتكلم وياكم.', en: 'Hello, I have a project idea and would like to talk.' }))} target="_blank" rel="noopener">
            <WhatsAppIcon />{t({ ar: 'ابدأ محادثة على واتساب', en: 'Start a WhatsApp chat' })}
          </a>
          <a className="bf-phone-link" href={`tel:+${CONTACT.whatsApp}`} dir="ltr">{CONTACT.whatsAppDisplay}</a>
        </div>
        <dl className="bf-contact-info">
          <div><dt>{t({ ar: 'المقر', en: 'Office' })}</dt><dd>{t(CONTACT.address)}</dd></div>
          <div><dt>{t({ ar: 'الفرع', en: 'Branch' })}</dt><dd>{t(CONTACT.branch)}</dd></div>
          <div><dt>{t({ ar: 'المقر الافتراضي', en: 'Virtual HQ' })}</dt><dd><a href={LINKS.virtualHQ} target="_blank" rel="noopener">{t({ ar: 'زر مقرنا الافتراضي', en: 'Visit our virtual HQ' })}<ArrowIcon /></a></dd></div>
        </dl>
      </div>
    </section>
  );
}

export function Footer() {
  const { t } = useLang();
  return (
    <footer className="bf-footer">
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
