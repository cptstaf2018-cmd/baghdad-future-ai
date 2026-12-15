import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { Briefcase, Layers, Stethoscope, Store, type LucideIcon } from 'lucide-react';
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

function ProductCard({ p, href, onVideo }: { p: Product; href?: string; onVideo: (v: VideoRequest) => void }) {
  return (
    <article className="bf-card">
      <div className="bf-card-media">
        <img src={p.img} alt={`لقطة من نظام ${p.name}`} loading="lazy" decoding="async" width="640" height="400" />
        {p.badge && <span className="bf-card-badge">{p.badge}</span>}
      </div>
      <div className="bf-card-body">
        <h3>{p.name} <small>— {p.tagline}</small></h3>
        <dl className="bf-ps">
          <div><dt>المشكلة</dt><dd>{p.problem}</dd></div>
          <div><dt>الحل</dt><dd>{p.solution}</dd></div>
        </dl>
        <div className="bf-price">
          {p.priceIQD ? (
            <p>يبدأ من <strong>{iqd.format(p.priceIQD)} د.ع</strong>{p.pricePeriod ? ` / ${p.pricePeriod}` : ''}</p>
          ) : null}
          <p className="bf-price-note">{p.priceNote ?? PRICING.defaultNote}</p>
        </div>
        <div className="bf-card-acts">
          <a className="bf-btn bf-btn-wa" href={waLink(p.waMessage)} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon />{p.ctaLabel ?? 'اطلب تجربة على واتساب'}
          </a>
          <button
            type="button"
            className="bf-btn bf-btn-ghost"
            onClick={() => onVideo({ title: `${p.name} — ${p.tagline}`, url: p.videoUrl, waMessage: p.waMessage })}
          >
            <PlayIcon />شاهد فيديو 30 ثانية
          </button>
        </div>
        {href && (
          <a className="bf-site-link" href={href} target="_blank" rel="noopener noreferrer">
            زيارة موقع {p.name} <ExternalIcon />
          </a>
        )}
      </div>
    </article>
  );
}

function PortfolioCard({ item, href }: { item: PortfolioItem; href: string }) {
  return (
    <a className="bf-card bf-card-work" href={href} target="_blank" rel="noopener noreferrer">
      <div className="bf-card-media">
        <img src={item.img} alt={`مشروع ${item.name}`} loading="lazy" decoding="async" width="640" height="400" />
      </div>
      <div className="bf-card-body">
        <span className="bf-kind">{item.kind}</span>
        <h3>{item.name}</h3>
        <p>{item.desc}</p>
        <span className="bf-site-link">شاهد المشروع <ExternalIcon /></span>
      </div>
    </a>
  );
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
      <div className="bf-wrap">
        <header className="bf-sec-head" data-reveal>
          <span className="bf-eyebrow">الأنظمة الجاهزة وأعمالنا</span>
          <h2 id="bf-systems-title">اختر النظام المناسب لنشاطك</h2>
          <p>اختار نوع شغلك، ونعرضلك بس الأنظمة اللي تحل مشكلتك.</p>
        </header>

        <div className="bf-tabs-track" data-reveal>
        <div className="bf-tabs" role="tablist" aria-label="نوع النشاط">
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
              className="bf-tab"
              onClick={() => setActive(t.id)}
              onKeyDown={e => onTabKey(e, i)}
            >
              {(() => { const Icon = TAB_ICONS[t.id] ?? Layers; return <Icon aria-hidden="true" />; })()}
              <span>{t.label}</span>
              {t.tag && <em className="bf-tab-tag">{t.tag}</em>}
            </button>
          ))}
        </div>
        </div>

        <div className="bf-panel" role="tabpanel" id={`panel-${active}`} aria-labelledby={`tab-${active}`} key={active}>
          {category ? (
            <>
              <p className="bf-panel-intro">{category.intro}</p>
              <div className="bf-grid">
                {category.products.map(p => (
                  <ProductCard key={p.id} p={p} href={p.siteUrl} onVideo={onVideo} />
                ))}
              </div>
            </>
          ) : (
            <>
              <p className="bf-panel-intro">مواقع وتطبيقات بنيناها حسب الطلب لأندية وشركات ومشاريع عراقية.</p>
              <div className="bf-grid">
                {PORTFOLIO.map(item => (
                  <PortfolioCard key={item.name} item={item} href={adminLinks.get(item.img) ?? item.href} />
                ))}
              </div>
              <div className="bf-custom-cta">
                <p>عندك فكرة مشروع خاص أو تطبيق لشركتك؟</p>
                <a className="bf-btn bf-btn-wa" href={waLink(WA_MESSAGES.customProject)} target="_blank" rel="noopener noreferrer">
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
