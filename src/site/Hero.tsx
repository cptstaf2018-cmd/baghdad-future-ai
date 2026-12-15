import { useEffect, useRef } from 'react';
import { useLang } from './i18n';
import BaghdadScene from './BaghdadScene';

export default function Hero() {
  const { t } = useLang();
  const ref = useRef<HTMLElement>(null);

  // Gentle depth on pointer move (fine pointers only) and pause motion when off-screen.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => el.classList.toggle('is-paused', !e.isIntersecting));
    io.observe(el);

    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || still) return () => io.disconnect();

    let raf = 0, tx = 0, ty = 0, x = 0, y = 0;
    const onMove = (e: PointerEvent) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 2;
      ty = (e.clientY / window.innerHeight - 0.5) * 2;
      if (!raf) raf = requestAnimationFrame(step);
    };
    const step = () => {
      x += (tx - x) * 0.06; y += (ty - y) * 0.06;
      el.style.setProperty('--px', x.toFixed(3));
      el.style.setProperty('--py', y.toFixed(3));
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.002 ? requestAnimationFrame(step) : 0;
    };
    el.addEventListener('pointermove', onMove);
    return () => { io.disconnect(); el.removeEventListener('pointermove', onMove); cancelAnimationFrame(raf); };
  }, []);

  return (
    <section className="bf-hero" id="top" data-section ref={ref} aria-labelledby="bf-hero-title">
      <div className="bf-scene"><BaghdadScene /></div>
      <div className="bf-hero-shade" aria-hidden="true" />
      <div className="bf-wrap bf-hero-inner">
        <div className="bf-hero-copy">
          <p className="bf-kicker bf-in" style={{ animationDelay: '80ms' }}>
            <span className="bf-kicker-dot" />{t({ ar: 'بغداد المستقبل للذكاء الاصطناعي', en: 'Baghdad Future AI' })}
          </p>
          <h1 id="bf-hero-title" className="bf-hero-title">
            <span className="bf-line bf-in" style={{ animationDelay: '160ms' }}>{t({ ar: 'من بغداد', en: 'From Baghdad.' })}</span>
            <span className="bf-line bf-mint bf-in" style={{ animationDelay: '300ms' }}>{t({ ar: 'نبني المستقبل.', en: 'We build the future.' })}</span>
          </h1>
          <p className="bf-hero-sub bf-in" style={{ animationDelay: '460ms' }}>
            {t({
              ar: 'نطوّر حلول الذكاء الاصطناعي والأنظمة الرقمية التي تساعد الشركات على إدارة أعمالها وخدمة عملائها.',
              en: 'We build AI solutions and digital platforms that help businesses operate smarter and serve customers better.',
            })}
          </p>
          <div className="bf-hero-ctas bf-in" style={{ animationDelay: '600ms' }}>
            <a href="#products" className="bf-btn bf-btn-mint">{t({ ar: 'استكشف منتجاتنا', en: 'Explore our products' })}</a>
            <a href="#contact" className="bf-btn bf-btn-line">{t({ ar: 'تحدث معنا', en: 'Talk to us' })}</a>
          </div>
        </div>
      </div>
      <a href="#products" className="bf-scroll-cue" aria-label={t({ ar: 'انتقل إلى المنتجات', en: 'Scroll to products' })}><span /></a>
    </section>
  );
}
