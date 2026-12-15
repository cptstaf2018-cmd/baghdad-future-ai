import { useEffect, useState } from 'react';
import { CLIENT_WORK, PRODUCTS, type L } from '@/data/content';
import { useLang } from './i18n';
import Shot from './Shot';
import { ArrowIcon } from './icons';

type Item = { id: string; name: L; category: L; desc: L; url: string; img: string };
type Override = { href?: string; hidden?: boolean };

/** Links and visibility edited in /admin (stored via /api/projects) override ours, matched by screenshot path. */
function useAdminOverrides() {
  const [map, setMap] = useState<Map<string, Override>>(new Map());
  useEffect(() => {
    let alive = true;
    fetch('/api/projects')
      .then(r => (r.ok ? r.json() : null))
      .then((d: { projects?: { img?: string; href?: string; hidden?: boolean }[] } | null) => {
        if (!alive || !Array.isArray(d?.projects)) return;
        const m = new Map<string, Override>();
        d.projects.forEach(p => { if (p.img) m.set(p.img, { href: p.href, hidden: p.hidden }); });
        setMap(m);
      })
      .catch(() => { /* keep built-in links */ });
    return () => { alive = false; };
  }, []);
  return map;
}

const INITIAL = 4;

export default function Work() {
  const { t } = useLang();
  const [tab, setTab] = useState<'clients' | 'products'>('clients');
  const [all, setAll] = useState(false);
  const overrides = useAdminOverrides();

  // Product links stay on our verified URLs; admin can hide client projects or update their links.
  const clients: Item[] = CLIENT_WORK
    .filter(w => !overrides.get(w.img)?.hidden)
    .map(w => ({ ...w, url: overrides.get(w.img)?.href || w.url }));
  const products: Item[] = PRODUCTS;
  const items = tab === 'clients' ? clients : products;
  const shown = all ? items : items.slice(0, INITIAL);

  return (
    <section className="bf-sec bf-ivory bf-work" id="work" data-section aria-labelledby="bf-work-title">
      <div className="bf-wrap">
        <header className="bf-head bf-head-row" data-reveal>
          <div>
            <p className="bf-eyebrow">{t({ ar: 'أعمالنا', en: 'Our work' })}</p>
            <h2 id="bf-work-title">{t({ ar: 'أعمال مختارة.', en: 'Selected work.' })}</h2>
          </div>
          <div className="bf-seg" role="group" aria-label={t({ ar: 'نوع الأعمال', en: 'Type of work' })}>
            <button type="button" aria-pressed={tab === 'clients'} onClick={() => { setTab('clients'); setAll(false); }}>
              {t({ ar: 'مشاريع العملاء', en: 'Client projects' })} <em>{clients.length}</em>
            </button>
            <button type="button" aria-pressed={tab === 'products'} onClick={() => { setTab('products'); setAll(false); }}>
              {t({ ar: 'منتجات الشركة', en: 'Our products' })} <em>{products.length}</em>
            </button>
          </div>
        </header>

        <ul className="bf-gallery" key={tab}>
          {shown.map((w, i) => (
            <li key={w.id} className={`bf-card bf-card-${i % 4}`}>
              <a href={w.url} target="_blank" rel="noopener">
                <span className="bf-card-shot"><Shot src={w.img} alt={t({ ar: `لقطة من ${w.name.ar}`, en: `Screenshot of ${w.name.en}` })} sizes={i % 4 === 0 ? '(min-width: 1000px) 60vw, 100vw' : '(min-width: 1000px) 40vw, 100vw'} /></span>
                <span className="bf-card-meta">
                  <small>{t(w.category)}</small>
                  <b>{t(w.name)}</b>
                  <span>{t(w.desc)}</span>
                </span>
                <span className="bf-card-go" aria-hidden="true"><ArrowIcon /></span>
              </a>
            </li>
          ))}
        </ul>

        {items.length > INITIAL && (
          <div className="bf-center">
            <button type="button" className="bf-btn bf-btn-ghost-dark" aria-expanded={all} onClick={() => setAll(v => !v)}>
              {all ? t({ ar: 'عرض أقل', en: 'Show less' }) : t({ ar: `عرض جميع الأعمال (${items.length})`, en: `Show all work (${items.length})` })}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
