import { useEffect, useRef, useState } from 'react';
import { PRODUCTS, waLink } from '@/data/content';
import { useLang } from './i18n';

/** The six apps we sell, shown one at a time in the glass panel. */
const APPS = PRODUCTS.filter(p => p.featured);
const DWELL = 4200;

function Chevron() {
  return (
    <svg className="bf-arrow" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <path d="m6.6 3.6 6 5.4-6 5.4" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Glass panel that cycles through the apps; tapping a bar jumps to that app. */
function AppPanel() {
  const { t } = useLang();
  const [i, setI] = useState(0);
  const [out, setOut] = useState(false);
  const [round, setRound] = useState(0);
  const still = useRef(typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  const go = (n: number) => {
    if (still.current) { setI(n); return; }
    setOut(true);
    window.setTimeout(() => { setI(n); setOut(false); }, 300);
  };

  useEffect(() => {
    if (still.current) return;
    const id = window.setTimeout(() => go((i + 1) % APPS.length), DWELL);
    return () => window.clearTimeout(id);
  }, [i, round]);

  const p = APPS[i];
  return (
    <aside className="bf-gh-panel" style={{ ['--app' as string]: p.ink }} aria-label={t({ ar: 'تطبيقاتنا', en: 'Our apps' })}>
      <div className={`bf-gh-pbody${out ? ' is-out' : ''}`} aria-live="polite">
        <div className="bf-gh-phead">
          <div>
            <p className="bf-gh-ptitle">{t(p.name)}<span className="bf-gh-dot" /></p>
            <p className="bf-gh-pcat">{t(p.category)}</p>
          </div>
          <span className="bf-gh-badge" aria-hidden="true">{t(p.name).trim().charAt(0)}</span>
        </div>
        <p className="bf-gh-pdesc">{t(p.desc)}</p>
      </div>
      <div className="bf-gh-track" role="tablist" aria-label={t({ ar: 'اختر تطبيقاً', en: 'Choose an app' })}>
        {APPS.map((a, n) => (
          <button
            key={a.id}
            type="button"
            role="tab"
            aria-selected={n === i}
            aria-label={t(a.name)}
            className={n < i ? 'is-done' : n === i ? 'is-on' : ''}
            style={{ ['--dwell' as string]: `${DWELL}ms` }}
            onClick={() => { go(n); setRound(r => r + 1); }}
          >
            <i key={n === i ? `on-${round}-${i}` : n} />
          </button>
        ))}
      </div>
      <a className="bf-gh-plink" href={p.url} target="_blank" rel="noopener">
        {t({ ar: 'اكتشف التطبيق', en: 'Discover the app' })}<Chevron />
      </a>
    </aside>
  );
}

/** The free MotionSites glass-sphere plate (template "ConSentinel"), used by its published URLs. */
const PLATE_VIDEO = 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260912_105953_21ad8049-9088-4a00-bad3-aee6b5575a2b.mp4';
const PLATE_POSTER = 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260912_105822_bf7c2d53-9957-4521-bbbf-7c1ab7a70130.png';

/** Holds the plate on its first frame for reduced motion, and resumes it when the tab comes back. */
function usePlate() {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const q = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => { if (q.matches) { v.pause(); v.currentTime = 0; } else v.play().catch(() => {}); };
    const onVis = () => { if (!document.hidden) sync(); };
    q.addEventListener('change', sync);
    document.addEventListener('visibilitychange', onVis);
    v.addEventListener('canplay', sync);
    sync();
    return () => { q.removeEventListener('change', sync); document.removeEventListener('visibilitychange', onVis); v.removeEventListener('canplay', sync); };
  }, []);
  return ref;
}

export default function Hero() {
  const { t } = useLang();
  const plate = usePlate();
  return (
    <section className="bf-gh" id="top" data-section aria-labelledby="bf-hero-title">
      <div className="bf-gh-plate" aria-hidden="true">
        <video ref={plate} className="bf-gh-video" src={PLATE_VIDEO} poster={PLATE_POSTER}
          autoPlay muted loop playsInline preload="auto" disablePictureInPicture />
        <span className="bf-gh-tint" />
      </div>
      <div className="bf-wrap bf-gh-inner">
        <div className="bf-gh-main">
          <div className="bf-gh-copy">
            <p className="bf-gh-eyebrow bf-in" style={{ animationDelay: '80ms' }}>
              {t({ ar: 'ذكاء اصطناعي للشركات العراقية', en: 'AI for Iraqi businesses' })}
            </p>
            <h1 id="bf-hero-title" className="bf-gh-title">
              <span className="bf-line bf-in" style={{ animationDelay: '160ms' }}>{t({ ar: 'من بغداد', en: 'From Baghdad,' })}</span>
              <span className="bf-line bf-in" style={{ animationDelay: '300ms' }}><b>{t({ ar: 'نبني المستقبل', en: 'we build the future' })}</b></span>
            </h1>
            <p className="bf-gh-tag bf-in" style={{ animationDelay: '460ms' }}>
              {t({ ar: 'برامج ذكية تشتغل بدالك، وتفهم لهجتك.', en: 'Smart software that works for you, in your dialect.' })}
            </p>
            <div className="bf-gh-ctas bf-in" style={{ animationDelay: '600ms' }}>
              <a className="bf-gh-cta" href={waLink(t({ ar: 'السلام عليكم، أريد أجرب تطبيقاتكم مجاناً.', en: 'Hello, I would like to try your apps for free.' }))} target="_blank" rel="noopener">
                <span>{t({ ar: 'جرّب مجاناً', en: 'Try it free' })}</span>
                <span className="bf-gh-knob"><Chevron /></span>
              </a>
              <a className="bf-btn bf-btn-line" href="#products">{t({ ar: 'استكشف تطبيقاتنا', en: 'Explore our apps' })}</a>
            </div>
          </div>
          <div className="bf-in" style={{ animationDelay: '700ms' }}><AppPanel /></div>
        </div>

        <div className="bf-gh-foot bf-in" style={{ animationDelay: '820ms' }}>
          <dl className="bf-gh-stats">
            <div className="bf-gh-stat">
              <dt>6</dt>
              <dd>{t({ ar: 'تطبيقات ذكية', en: 'Smart apps' })}<br />{t({ ar: 'جاهزة للعمل', en: 'ready to use' })}</dd>
            </div>
            <span className="bf-gh-slash" aria-hidden="true" />
            <div className="bf-gh-stat">
              <dt>3</dt>
              <dd>{t({ ar: 'أيام تجربة', en: 'Free trial days' })}<br />{t({ ar: 'مجانية لكل تطبيق', en: 'on every app' })}</dd>
            </div>
          </dl>
          <a className="bf-gh-meet" href="#products">
            <span className="bf-gh-thumb" aria-hidden="true">
              {APPS.map(a => <i key={a.id} style={{ background: a.ink }} />)}
            </span>
            <b>{t({ ar: 'تعرّف على تطبيقاتنا', en: 'Meet our apps' })}</b>
            <span className="bf-gh-knob is-dark"><Chevron /></span>
          </a>
        </div>
      </div>
    </section>
  );
}
