import { useState } from 'react';
import { COMPARE, PLANS, ROI, waLink } from '@/data/landingData';
import { Check, X } from 'lucide-react';

const num = new Intl.NumberFormat('en-US');
const ext = { target: '_blank', rel: 'noopener noreferrer' } as const;

// ─── Manual vs AI comparison + transparent time calculator ─────────────────
export function Compare() {
  const [perDay, setPerDay] = useState(ROI.initial);
  const perMonth = perDay * 30;
  const hours = Math.round((perMonth * ROI.minutesPerReply) / 60);

  return (
    <section className="bf-sec bf-sec-band" aria-labelledby="bf-compare-title">
      <div className="bf-container" data-reveal>
        <div className="bf-sec-head">
          <div className="bf-eyebrow">ليش أصحاب المشاريع يحوّلون للذكاء الاصطناعي؟</div>
          <h2 id="bf-compare-title">{COMPARE.title}</h2>
        </div>

        <div className="bf-compare-grid">
          <div className="bf-compare-card">
            <h3><span>الطريقة التقليدية (رد يدوي)</span><small className="bf-rose-txt">تكلفة وضياع طلبات</small></h3>
            <ul className="bf-compare-list">
              {COMPARE.manual.map(t => <li key={t}><X className="bf-rose-txt" aria-hidden="true" />{t}</li>)}
            </ul>
          </div>
          <div className="bf-compare-card is-ai">
            <h3><span>أنظمة بغداد المستقبل AI</span><small className="bf-accent-txt">أتمتة كاملة</small></h3>
            <ul className="bf-compare-list">
              {COMPARE.ai.map(t => <li key={t}><Check className="bf-accent-txt" aria-hidden="true" />{t}</li>)}
            </ul>
          </div>
        </div>

        <div className="bf-roi">
          <div>
            <h3>احسب كم وقت يرجعلك «وكيل»:</h3>
            <label className="bf-roi-label" htmlFor="bf-roi-range">
              عدد الرسائل اللي توصلك يومياً: <strong className="bf-accent-txt">{num.format(perDay)} رسالة / يوم</strong>
            </label>
            <input
              id="bf-roi-range"
              type="range"
              min={ROI.min}
              max={ROI.max}
              step={ROI.step}
              value={perDay}
              onChange={e => setPerDay(Number(e.target.value))}
              className="bf-roi-range"
            />
            <p className="bf-roi-note">
              تقدير تقريبي بافتراض {ROI.minutesPerReply === 1 ? 'دقيقة واحدة' : `${ROI.minutesPerReply} دقائق`} لكل رد يدوي و30 يوم بالشهر.
            </p>
          </div>
          <div className="bf-roi-metrics" aria-live="polite">
            <div className="bf-roi-stat"><strong>{num.format(hours)} ساعة</strong><span>وقت رد يدوي تتوفر شهرياً</span></div>
            <div className="bf-roi-stat"><strong>{num.format(perMonth)}</strong><span>رسالة شهرياً يرد عليها النظام</span></div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Plans ──────────────────────────────────────────────────────────────────
export function Pricing() {
  return (
    <section className="bf-sec" id="pricing" aria-labelledby="bf-pricing-title">
      <div className="bf-container" data-reveal>
        <div className="bf-sec-head">
          <div className="bf-eyebrow">خطط واضحة بالدينار العراقي</div>
          <h2 id="bf-pricing-title">ابدأ 3 أيام مجاناً، وبعدها اختر باقتك</h2>
          <p>بلا عقود معقدة ولا رسوم مخفية — الدفع عبر زين كاش، سوبر كي، أو نقداً.</p>
        </div>

        <div className="bf-pricing-grid">
          {PLANS.map(p => (
            <article key={p.id} className={`bf-price-card${p.popular ? ' is-pop' : ''}`}>
              <span className={`bf-plan-label${p.popular ? ' bf-accent-txt' : ''}`}>{p.label}</span>
              <h3>{p.title}</h3>
              <p className="bf-price-tag">
                {p.priceIQD ? `${num.format(p.priceIQD)} د.ع` : p.priceText} <small>/ {p.period}</small>
              </p>
              <ul>
                {p.features.map(f => <li key={f}><Check aria-hidden="true" />{f}</li>)}
              </ul>
              <a href={waLink(p.waMessage)} {...ext} className={`bf-btn ${p.popular ? 'bf-btn-emerald' : 'bf-btn-ghost'}`}>{p.cta}</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
