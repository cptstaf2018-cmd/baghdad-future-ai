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

const INITIAL = 6;

/** Shown in the card's browser bar: the real domain, or the project name for free hosting sub-domains. */
const host = (url: string, name: string) => {
  try {
    const h = new URL(url).host.replace(/^www\./, '');
    return /\.(netlify|vercel)\.app$/.test(h) ? name : h;
  } catch { return name; }
};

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
            <li key={w.id} className="bf-card bf-work-card" style={{ animationDelay: `${(i % 6) * 60}ms` }}>
              <a href={w.url} target="_blank" rel="noopener">
                <span className="bf-frame">
                  <span className="bf-frame-bar" aria-hidden="true"><i /><i /><i /><span dir="ltr">{host(w.url, w.name.en)}</span></span>
                  <span className="bf-card-shot"><Shot src={w.img} alt={t({ ar: `لقطة من ${w.name.ar}`, en: `Screenshot of ${w.name.en}` })} sizes="(min-width: 1100px) 30vw, (min-width: 700px) 45vw, 92vw" /></span>
                </span>
                <span className="bf-card-meta">
                  <small>{t(w.category)}</small>
                  <b>{t(w.name)}</b>
                  <span>{t(w.desc)}</span>
                </span>
                <span className="bf-work-go">{t({ ar: 'زيارة الموقع', en: 'Visit site' })}<ArrowIcon /></span>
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
