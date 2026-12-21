import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { PRODUCTS, waLink, type ProductId } from '@/data/content';
import { useLang } from './i18n';
import { CareCarDemo, MasarDemo, SanadDemo, WakeelDemo } from './Demos';
import Shot from './Shot';
import { ArrowIcon, CheckIcon } from './icons';

/** `inert` keeps collapsed content out of the tab order while still allowing a height transition. */
export const inertIf = (closed: boolean) => (closed ? ({ inert: '' } as Record<string, string>) : {});

const FEATURED = PRODUCTS.filter(p => p.featured);
const OTHERS = PRODUCTS.filter(p => !p.featured);
const DEMOS: Record<string, (p: { play: boolean }) => JSX.Element> = {
  wakeel: WakeelDemo, masar: MasarDemo, carecar: CareCarDemo, sanad: SanadDemo,
};

/** True once the element is on screen (and while it stays there). */
function useOnScreen<T extends Element>() {
  const ref = useRef<T>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, on] as const;
}

export default function Products() {
  const { t } = useLang();
  const [active, setActive] = useState<ProductId>('wakeel');
  const [more, setMore] = useState(false);
  const [stageRef, onScreen] = useOnScreen<HTMLDivElement>();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const p = FEATURED.find(x => x.id === active)!;
  const Demo = DEMOS[p.id];

  const onKey = (e: KeyboardEvent, i: number) => {
    const dir = document.documentElement.dir === 'rtl' ? -1 : 1;
    const map: Record<string, number> = { ArrowDown: 1, ArrowUp: -1, ArrowRight: dir, ArrowLeft: -dir };
    let n = e.key in map ? (i + map[e.key] + FEATURED.length) % FEATURED.length : -1;
    if (e.key === 'Home') n = 0;
    if (e.key === 'End') n = FEATURED.length - 1;
    if (n < 0) return;
    e.preventDefault();
    setActive(FEATURED[n].id);
    tabs.current[n]?.focus();
  };

  return (
    <section className="bf-sec bf-ivory" id="products" data-section aria-labelledby="bf-products-title">
      <div className="bf-wrap">
        <header className="bf-head" data-reveal>
          <p className="bf-eyebrow">{t({ ar: 'منتجاتنا', en: 'Our products' })}</p>
          <h2 id="bf-products-title">{t({ ar: 'تقنية صُممت لتفهم أعمالك.', en: 'Technology designed to understand your business.' })}</h2>
        </header>

        <div className="bf-showcase" style={{ ['--acc' as string]: p.accent, ['--ink' as string]: p.ink }} data-reveal>
          <div className="bf-pnav" role="tablist" aria-label={t({ ar: 'المنتجات', en: 'Products' })} aria-orientation="vertical">
            {FEATURED.map((x, i) => (
              <button
                key={x.id}
                ref={el => { tabs.current[i] = el; }}
                role="tab"
                type="button"
                id={`ptab-${x.id}`}
                aria-selected={active === x.id}
                aria-controls="bf-pstage"
                tabIndex={active === x.id ? 0 : -1}
                className={`bf-ptab${active === x.id ? ' is-active' : ''}`}
                style={{ ['--acc' as string]: x.accent, ['--ink' as string]: x.ink }}
                onClick={() => setActive(x.id)}
                onKeyDown={e => onKey(e, i)}
              >
                <span className="bf-ptab-n">0{i + 1}</span>
                <span className="bf-ptab-name">{t(x.name)}</span>
                <span className="bf-ptab-cat">{t(x.category)}</span>
              </button>
            ))}
          </div>

          <div className="bf-pstage" id="bf-pstage" role="tabpanel" aria-labelledby={`ptab-${p.id}`} ref={stageRef}>
            <div className="bf-pcopy" key={`c-${p.id}`}>
              <p className="bf-pcat">{t(p.name)} — {t(p.category)}</p>
              <h3>{t(p.headline)}</h3>
              <p className="bf-pdesc">{t(p.desc)}</p>
              {p.points && (
                <ul className="bf-ppoints">
                  {p.points.map(pt => <li key={pt.ar}><CheckIcon />{t(pt)}</li>)}
                </ul>
              )}
              <div className="bf-pctas">
                <a className="bf-btn bf-btn-dark" href={p.url} target="_blank" rel="noopener">
                  {t({ ar: `اكتشف ${p.name.ar}`, en: `Discover ${p.name.en}` })}<ArrowIcon />
                </a>
                <a className="bf-btn bf-btn-ghost-dark" href={waLink(t({ ar: `السلام عليكم، أريد أعرف أكثر عن ${p.name.ar}.`, en: `Hello, I would like to know more about ${p.name.en}.` }))} target="_blank" rel="noopener">
                  {t({ ar: 'اسألنا على واتساب', en: 'Ask us on WhatsApp' })}
                </a>
              </div>
            </div>
            <div className="bf-pdemo" data-demo={p.id} key={`d-${p.id}`}>
              {Demo ? (
                <Demo play={onScreen} />
              ) : (
                <Shot src={p.img} alt={t(p.name)} sizes="(min-width: 900px) 560px, 92vw" className="bf-pshot" />
              )}
            </div>
          </div>
        </div>

        <div className="bf-dir" data-reveal>
          <button type="button" className="bf-dir-toggle" aria-expanded={more} aria-controls="bf-dir-list" onClick={() => setMore(v => !v)}>
            <span>{t({ ar: 'بقية منتجاتنا', en: 'More of our products' })} <em>{OTHERS.length}</em></span>
            <span className="bf-plus" aria-hidden="true" />
          </button>
          <div id="bf-dir-list" className={`bf-collapse${more ? ' is-open' : ''}`} {...inertIf(!more)}>
            <div>
              <ul className="bf-dir-list">
                {OTHERS.map(x => (
                  <li key={x.id} style={{ ['--ink' as string]: x.ink }}>
                    <a href={x.url} target="_blank" rel="noopener" className="bf-dir-item">
                      <span className="bf-dir-shot"><Shot src={x.img} alt="" sizes="(min-width: 900px) 220px, 40vw" /></span>
                      <span className="bf-dir-text">
                        <small>{t(x.category)}</small>
                        <b>{t(x.name)}</b>
                        <span>{t(x.desc)}</span>
                      </span>
                      <span className="bf-dir-go">{t({ ar: 'زيارة الموقع', en: 'Visit site' })}<ArrowIcon /></span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
