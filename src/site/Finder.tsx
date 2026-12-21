import { useRef, useState, type KeyboardEvent } from 'react';
import { NEEDS, PRODUCTS, waLink } from '@/data/content';
import { useLang } from './i18n';
import { ArrowIcon, WhatsAppIcon } from './icons';

export default function Finder() {
  const { t } = useLang();
  const [sel, setSel] = useState(NEEDS[0].id);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const need = NEEDS.find(n => n.id === sel)!;
  const product = need.product ? PRODUCTS.find(p => p.id === need.product) : undefined;
  const link = product ? { href: product.url, label: { ar: `اكتشف ${product.name.ar}`, en: `Discover ${product.name.en}` }, external: true } : need.link && { ...need.link, external: false };

  const onKey = (e: KeyboardEvent, i: number) => {
    const rtl = document.documentElement.dir === 'rtl';
    const step = { ArrowDown: 1, ArrowUp: -1, ArrowLeft: rtl ? 1 : -1, ArrowRight: rtl ? -1 : 1 }[e.key as string];
    if (!step) return;
    e.preventDefault();
    const n = (i + step + NEEDS.length) % NEEDS.length;
    setSel(NEEDS[n].id);
    refs.current[n]?.focus();
  };

  return (
    <section className="bf-sec bf-finder" id="finder" data-section aria-labelledby="bf-finder-title">
      <div className="bf-wrap bf-finder-grid">
        <div data-reveal>
          <p className="bf-eyebrow">{t({ ar: 'ابدأ من احتياجك', en: 'Start from your need' })}</p>
          <h2 id="bf-finder-title">{t({ ar: 'ما الذي تريد تطويره في عملك؟', en: 'What would you like to improve in your business?' })}</h2>
          <div className="bf-options" role="radiogroup" aria-labelledby="bf-finder-title">
            {NEEDS.map((n, i) => (
              <button
                key={n.id}
                ref={el => { refs.current[i] = el; }}
                type="button"
                role="radio"
                aria-checked={sel === n.id}
                tabIndex={sel === n.id ? 0 : -1}
                className={`bf-option${sel === n.id ? ' is-on' : ''}`}
                onClick={() => setSel(n.id)}
                onKeyDown={e => onKey(e, i)}
              >
                {t(n.label)}
              </button>
            ))}
          </div>
        </div>

        <div className="bf-answer" aria-live="polite" data-reveal style={product ? { ['--acc' as string]: product.accent } : undefined}>
          <div className="bf-answer-in" key={need.id}>
            <p className="bf-answer-kicker">{product ? t({ ar: 'المنتج المناسب', en: 'The right product' }) : t({ ar: 'الخدمة المناسبة', en: 'The right service' })}</p>
            <h3>{t(need.title)}</h3>
            <p>{t(need.benefit)}</p>
            <div className="bf-answer-ctas">
              <a className="bf-btn bf-btn-mint" href={waLink(t(need.wa))} target="_blank" rel="noopener">
                <WhatsAppIcon />{t({ ar: 'استشارة على واتساب', en: 'WhatsApp consultation' })}
              </a>
              {link && (
                <a className="bf-btn bf-btn-line" href={link.href} {...(link.external ? { target: '_blank', rel: 'noopener' } : {})}>
                  {t(link.label)}{link.external && <ArrowIcon />}
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
