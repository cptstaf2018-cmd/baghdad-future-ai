import { useEffect, useRef, useState, type KeyboardEvent, type MouseEvent } from 'react';
import { Briefcase, Check, Layers, Stethoscope, Store, type LucideIcon } from 'lucide-react';
import {
  CATEGORIES,
  CUSTOM_TAB,
  PORTFOLIO,
  PRICING,
  WA_MESSAGES,
  waLink,
  type PortfolioItem,
  type Product,
} from '@/data/landingData';
import { ExternalIcon, PlayIcon, WhatsAppIcon } from './icons';
import type { VideoRequest } from './VideoModal';

const TABS: { id: string; label: string; tag?: string }[] = [...CATEGORIES.map(c => ({ id: c.id, label: c.label, tag: c.tag })), CUSTOM_TAB];
const iqd = new Intl.NumberFormat('en-US');
const TAB_ICONS: Record<string, LucideIcon> = { stores: Store, offices: Briefcase, services: Stethoscope, custom: Layers };

/** Portfolio links edited in the /admin dashboard (stored via /api/projects) override ours, matched by image. */
function useAdminLinks(): Map<string, string> {
  const [links, setLinks] = useState<Map<string, string>>(new Map());
  useEffect(() => {
    let alive = true;
    fetch('/api/projects')
      .then(r => (r.ok ? r.json() : null))
      .then((data: { projects?: { img?: string; href?: string }[] } | null) => {
        if (!alive || !Array.isArray(data?.projects)) return;
        const m = new Map<string, string>();
        data.projects.forEach(p => { if (p.img && p.href) m.set(p.img, p.href); });
        setLinks(m);
      })
      .catch(() => { /* static links from landingData stay in place */ });
    return () => { alive = false; };
  }, []);
  return links;
}

/** Pointer-follow glare plus a slight 3D tilt on wide screens (off for reduced motion). */
function useGlare() {
  const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  return {
    onMouseMove: (e: MouseEvent<HTMLElement>) => {
      const card = e.currentTarget;
      const r = card.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      card.style.setProperty('--gx', `${x}px`);
      card.style.setProperty('--gy', `${y}px`);
      if (!reduced && window.innerWidth > 900) {
        card.style.transform = `rotateX(${((y / r.height) - 0.5) * -4}deg) rotateY(${((x / r.width) - 0.5) * 4}deg) translateY(-3px)`;
      }
    },
    onMouseLeave: (e: MouseEvent<HTMLElement>) => { e.currentTarget.style.transform = ''; },
  };
}

function Visual({ kicker, specs, waves }: { kicker?: string; specs?: [string, string][]; waves?: number[] }) {
  return (
    <div className="bf-card-visual">
      {kicker && <span className="bf-card-kicker">{kicker}</span>}
      {specs && specs.length > 0 && (
        <dl className="bf-mini-console">
          {specs.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
        </dl>
      )}
      {waves && <div className="bf-wave-bars" aria-hidden="true">{waves.map((w, i) => <i key={i} style={{ height: `${w}%` }} />)}</div>}
    </div>
  );
}

function ProductCard({ p, wide, onVideo }: { p: Product; wide: boolean; onVideo: (v: VideoRequest) => void }) {
  const glare = useGlare();
  return (
    <article className={`bf-glare-card${wide ? ' is-featured' : ''}`} {...glare}>
      <Visual kicker={p.kicker ?? p.tagline} specs={p.specs} waves={p.waves} />
      <div className="bf-card-body">
        {p.badge && <span className="bf-card-badge">{p.badge}</span>}
        <h3>{p.name} <small>— {p.tagline}</small></h3>
        <p className="bf-card-problem"><b>المشكلة:</b> {p.problem}</p>
        <p className="bf-card-desc">{p.solution}</p>
        {p.points && (
          <ul className="bf-card-points">
            {p.points.map(pt => <li key={pt}><Check aria-hidden="true" /><span>{pt}</span></li>)}
          </ul>
        )}
        <div className="bf-card-foot">
          <div className="bf-price">
            {p.priceIQD ? (
              <p>يبدأ من <strong>{iqd.format(p.priceIQD)} د.ع</strong>{p.pricePeriod ? ` / ${p.pricePeriod}` : ''}</p>
            ) : null}
            <p className="bf-price-note">{p.priceNote ?? PRICING.defaultNote}</p>
          </div>
          <div className="bf-btn-row">
            <a className="bf-btn bf-btn-emerald" href={waLink(p.waMessage)} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon />{p.ctaLabel ?? 'جرّبه على واتساب'}
            </a>
            <button
              type="button"
              className="bf-btn bf-btn-ghost"
              onClick={() => onVideo({ title: `${p.name} — ${p.tagline}`, url: p.videoUrl, waMessage: p.waMessage })}
            >
              <PlayIcon />عرض توضيحي
            </button>
          </div>
          {p.siteUrl && (
            <a className="bf-site-link" href={p.siteUrl} target="_blank" rel="noopener noreferrer">
              زيارة موقع {p.name} <ExternalIcon />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

function PortfolioCard({ item, href }: { item: PortfolioItem; href: string }) {
  const glare = useGlare();
  return (
    <article className="bf-glare-card" {...glare}>
      <Visual kicker="مشروع منجز" specs={[['النوع', item.kind]]} />
      <div className="bf-card-body">
        <h3>{item.name}</h3>
        <p className="bf-card-desc">{item.desc}</p>
        <div className="bf-card-foot">
          <div className="bf-btn-row">
            <a className="bf-btn bf-btn-ghost" href={href} target="_blank" rel="noopener noreferrer">
              شاهد المشروع <ExternalIcon />
            </a>
            <a
              className="bf-btn bf-btn-emerald"
              href={waLink(`السلام عليكم، شفت مشروع ${item.name} وأريد استشارة لمشروع مشابه`)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon />اطلب مشروع مشابه
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}

/** A lone card in the last row of the 2-column grid is widened so the grid has no gap. */
function wideFlags(items: { featured?: boolean }[]): boolean[] {
  let col = 0;
  const flags = items.map(it => {
    if (it.featured) { col = 0; return true; }
    col = (col + 1) % 2;
    return false;
  });
  if (col === 1 && flags.length) flags[flags.length - 1] = true;
  return flags;
}

export default function Systems({ onVideo }: { onVideo: (v: VideoRequest) => void }) {
  const [active, setActive] = useState(TABS[0].id);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const adminLinks = useAdminLinks();

  // «أعمالنا» in the navbar points at #work: open the portfolio tab.
  useEffect(() => {
    const sync = () => { if (window.location.hash === '#work') setActive(CUSTOM_TAB.id); };
    sync();
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);

  const onTabKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    // RTL: ArrowLeft moves to the next tab.
    const step = e.key === 'ArrowLeft' ? 1 : e.key === 'ArrowRight' ? -1 : 0;
    let next = step ? (i + step + TABS.length) % TABS.length : -1;
    if (e.key === 'Home') next = 0;
    if (e.key === 'End') next = TABS.length - 1;
    if (next < 0) return;
    e.preventDefault();
    setActive(TABS[next].id);
    tabRefs.current[next]?.focus();
  };

  const category = CATEGORIES.find(c => c.id === active);

  return (
    <section className="bf-sec" id="systems" aria-labelledby="bf-systems-title">
      <span id="work" className="bf-anchor" aria-hidden="true" />
      <div className="bf-container">
        <header className="bf-sec-head" data-reveal>
          <div className="bf-eyebrow">اختر حسب مجال عملك</div>
          <h2 id="bf-systems-title">أنظمة جاهزة للتشغيل الفوري</h2>
          <p>كل شريحة لها نظامها الخاص؛ اختصر الطريق واختر قطاعك.</p>
        </header>

        <div className="bf-seg-tabs" role="tablist" aria-label="نوع النشاط" data-reveal>
          {TABS.map((t, i) => (
            <button
              key={t.id}
              ref={el => { tabRefs.current[i] = el; }}
              role="tab"
              type="button"
              id={`tab-${t.id}`}
              aria-selected={active === t.id}
              aria-controls={`panel-${t.id}`}
              tabIndex={active === t.id ? 0 : -1}
              className={`bf-seg-btn${active === t.id ? ' is-active' : ''}`}
              onClick={() => setActive(t.id)}
              onKeyDown={e => onTabKey(e, i)}
            >
              {(() => { const Icon = TAB_ICONS[t.id] ?? Layers; return <Icon aria-hidden="true" />; })()}
              <span>{t.label}</span>
              {t.tag && <em className="bf-tab-tag">{t.tag}</em>}
            </button>
          ))}
        </div>

        <div className="bf-panel" role="tabpanel" id={`panel-${active}`} aria-labelledby={`tab-${active}`} key={active}>
          {category ? (
            <>
              <p className="bf-panel-intro">{category.intro}</p>
              <div className="bf-bento">
                {(() => {
                  const wide = wideFlags(category.products);
                  return category.products.map((p, i) => <ProductCard key={p.id} p={p} wide={wide[i]} onVideo={onVideo} />);
                })()}
              </div>
            </>
          ) : (
            <>
              <p className="bf-panel-intro">مواقع وتطبيقات بنيناها حسب الطلب لأندية وشركات ومشاريع عراقية.</p>
              <div className="bf-bento">
                {PORTFOLIO.map(item => (
                  <PortfolioCard key={item.name} item={item} href={adminLinks.get(item.img) ?? item.href} />
                ))}
              </div>
              <div className="bf-custom-cta">
                <p>عندك فكرة مشروع خاص أو تطبيق لشركتك؟</p>
                <a className="bf-btn bf-btn-emerald" href={waLink(WA_MESSAGES.customProject)} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon />اطلب استشارة
                </a>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
