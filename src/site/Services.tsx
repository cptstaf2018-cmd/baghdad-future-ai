import { useState } from 'react';
import { SERVICES, waLink } from '@/data/content';
import { useLang } from './i18n';
import { inertIf } from './Products';
import { WhatsAppIcon } from './icons';

export default function Services() {
  const { t } = useLang();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="bf-sec bf-services" id="services" data-section aria-labelledby="bf-services-title">
      <div className="bf-wrap">
        <header className="bf-head bf-head-split" data-reveal>
          <p className="bf-eyebrow">{t({ ar: 'خدماتنا', en: 'Services' })}</p>
          <h2 id="bf-services-title">{t({ ar: 'حلول رقمية على مقاس أعمالك.', en: 'Digital solutions tailored to your business.' })}</h2>
        </header>
        <ol className="bf-svc-list" data-reveal>
          {SERVICES.map((s, i) => {
            const isOpen = open === i;
            return (
              <li key={s.title.en} className={`bf-svc${isOpen ? ' is-open' : ''}`}>
                <h3>
                  <button type="button" aria-expanded={isOpen} aria-controls={`svc-${i}`} id={`svc-h-${i}`} onClick={() => setOpen(isOpen ? null : i)}>
                    <span className="bf-svc-n">{String(i + 1).padStart(2, '0')}</span>
                    <span className="bf-svc-t">{t(s.title)}</span>
                    <span className="bf-plus" aria-hidden="true" />
                  </button>
                </h3>
                <div id={`svc-${i}`} role="region" aria-labelledby={`svc-h-${i}`} className={`bf-collapse${isOpen ? ' is-open' : ''}`} {...inertIf(!isOpen)}>
                  <div>
                    <div className="bf-svc-body">
                      <p>{t(s.desc)}</p>
                      <ul>{s.items.map(it => <li key={it.en}>{t(it)}</li>)}</ul>
                      <a className="bf-btn bf-btn-line bf-btn-sm" href={waLink(t(s.wa))} target="_blank" rel="noopener">
                        <WhatsAppIcon />{t({ ar: 'اطلب هذه الخدمة', en: 'Request this service' })}
                      </a>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
