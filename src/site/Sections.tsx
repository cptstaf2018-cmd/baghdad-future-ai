import { useState, type FormEvent } from 'react';
import {
  ACADEMY,
  CONTACT,
  FAQ,
  FOUNDER,
  GOVERNORATES,
  LINKS,
  SOCIALS,
  WA_MESSAGES,
  waLink,
  wakeelDemoLink,
} from '@/data/landingData';
import { Plus } from 'lucide-react';
import { BrandMark, WhatsAppIcon } from './icons';
import { socialIcons } from './socials';

const ext = { target: '_blank', rel: 'noopener noreferrer' } as const;
const tel = (n: string) => `tel:${n.replace(/\s/g, '')}`;

// ─── Done for you ───────────────────────────────────────────────────────────
const STEPS = [
  { n: '01 / الإرسال', title: 'دز قائمة شغلك على واتساب', body: 'أرسل 5 منتجات أو قائمة أسعار أو طبيعة عملك برسالة وحدة بس.' },
  { n: '02 / التجهيز', title: 'نبرمج ونربط النظام مجاناً', body: 'فريقنا في بغداد وأربيل يضبط الردود ويربط النظام بدون أي جهد تقني منك.' },
  { n: '03 / التشغيل', title: 'جرّب 3 أيام قبل ما تدفع', body: 'شوف النظام ويا زبائنك الحقيقيين، وإذا اقتنعت فعّل اشتراكك.' },
];

export function Onboarding() {
  return (
    <section className="bf-sec bf-sec-band" id="onboarding" aria-labelledby="bf-how-title">
      <div className="bf-container" data-reveal>
        <div className="bf-sec-head">
          <div className="bf-eyebrow">بدون إعداد معقد</div>
          <h2 id="bf-how-title">إحنا نجهزلك كلشي خلال 24 ساعة</h2>
        </div>
        <ol className="bf-steps">
          {STEPS.map(s => (
            <li key={s.n} className="bf-step-card">
              <div className="bf-step-num">{s.n}</div>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </li>
          ))}
        </ol>
        <div className="bf-center">
          <a className="bf-btn bf-btn-emerald" href={waLink(WA_MESSAGES.doneForYou)} {...ext}><WhatsAppIcon />دز تفاصيل شغلك هسه</a>
        </div>
      </div>
    </section>
  );
}

// ─── Founder ────────────────────────────────────────────────────────────────
export function Founder() {
  return (
    <section className="bf-sec" id="founder" aria-labelledby="bf-founder-title">
      <div className="bf-container">
        <div className="bf-founder" data-reveal>
          <div className="bf-founder-avatar">
            {FOUNDER.photo
              ? <img src={FOUNDER.photo} alt={FOUNDER.name} loading="lazy" decoding="async" width="440" height="440" />
              : <span className="bf-founder-letter" aria-hidden="true">س</span>}
            <span className="bf-founder-loc">بغداد • أربيل</span>
          </div>
          <div>
            <div className="bf-eyebrow">شركة عراقية حقيقية على الأرض</div>
            <h2 id="bf-founder-title">تشتغل ويا فريق عراقي حقيقي، مو موقع مجهول</h2>
            <p className="bf-founder-name">{FOUNDER.name} — {FOUNDER.role}</p>
            {FOUNDER.story.map(s => <p key={s} className="bf-muted">{s}</p>)}
            <dl className="bf-meta-grid">
              <div className="bf-meta-cell">
                <dt>بغداد — المقر الرئيسي</dt>
                <dd>{CONTACT.mapsUrl ? <a href={CONTACT.mapsUrl} {...ext}>{CONTACT.address}</a> : CONTACT.address || 'بغداد، العراق'}</dd>
              </div>
              {CONTACT.branch && <div className="bf-meta-cell"><dt>أربيل — الفرع الثاني</dt><dd>{CONTACT.branch.replace(/^أربيل\s*—\s*/, '')}</dd></div>}
              {CONTACT.phone && (
                <div className="bf-meta-cell"><dt>الهاتف</dt><dd><a href={tel(CONTACT.phone)} dir="ltr" className="bf-strong">{CONTACT.phone}</a></dd></div>
              )}
              <div className="bf-meta-cell"><dt>النطاق</dt><dd>العراق والخليج منذ 2023</dd></div>
            </dl>
            <div className="bf-btn-row bf-btn-row-start">
              <a className="bf-btn bf-btn-emerald" href={waLink(WA_MESSAGES.founder)} {...ext}><WhatsAppIcon />تواصل معنا مباشرة</a>
              <a className="bf-btn bf-btn-ghost" href={LINKS.founderFacebook} {...ext}>صفحة كابتن سعد ↗</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Academy (separate from sales) ──────────────────────────────────────────
type Status = 'idle' | 'sending' | 'sent' | 'error';

export function Academy() {
  const [status, setStatus] = useState<Status>('idle');

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const data = {
      name: String(f.get('name') || '').trim(),
      governorate: String(f.get('governorate') || ''),
      whatsapp: String(f.get('whatsapp') || '').trim(),
      goal: String(f.get('goal') || '').trim(),
    };

    if (ACADEMY.formEndpoint) {
      setStatus('sending');
      try {
        const r = await fetch(ACADEMY.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ ...data, source: 'baghdad-future-ai.my' }),
        });
        if (!r.ok) throw new Error(String(r.status));
        setStatus('sent');
      } catch {
        setStatus('error');
      }
      return;
    }

    if (ACADEMY.whatsApp) {
      const msg = [
        `تسجيل في ورشة أكاديمية بغداد المستقبل (${ACADEMY.days} أيام):`,
        `الاسم: ${data.name}`,
        `المحافظة: ${data.governorate}`,
        `واتساب: ${data.whatsapp}`,
        `الهدف: ${data.goal || 'التطبيق العملي للذكاء الاصطناعي'}`,
      ].join('\n');
      window.open(waLink(msg, ACADEMY.whatsApp), '_blank', 'noopener');
      setStatus('sent');
      return;
    }

    // No endpoint or academy WhatsApp configured yet: continue on the academy site.
    window.open(ACADEMY.siteUrl, '_blank', 'noopener');
    setStatus('sent');
  };

  return (
    <section className="bf-sec" id="academy" aria-labelledby="bf-academy-title">
      <div className="bf-container">
        <div className="bf-academy" data-reveal>
          <div>
            <span className="bf-amber-pill">{ACADEMY.seats} مقعداً فقط لكل دفعة • شهادة إتمام</span>
            <h2 id="bf-academy-title">أكاديمية بغداد المستقبل: ورشة تطبيقية مجانية ({ACADEMY.days} أيام)</h2>
            <p className="bf-muted">
              تطبيق عملي مباشر أونلاين لصناعة الإعلانات، أتمتة واتساب، وبناء خدمات ذكاء اصطناعي مطلوبة في السوق العراقي.
            </p>
            <ul className="bf-ac-badges">
              <li>{ACADEMY.days} أيام أونلاين</li><li>{ACADEMY.seats} مقعداً</li><li>شهادة إتمام</li>
            </ul>
            <p className="bf-ac-note">* قسم تعليمي مستقل عن مبيعات الأنظمة.</p>
          </div>

          <form className="bf-ac-form" onSubmit={onSubmit} aria-labelledby="bf-form-title">
            <h3 id="bf-form-title">احجز مقعدك في الدفعة القادمة</h3>
            {status === 'sent' ? (
              <div className="bf-form-done" role="status">
                <p><strong>وصل طلبك 🎉</strong></p>
                <p>راح نتواصل وياك على الواتساب قبل بداية الدفعة.</p>
                {ACADEMY.telegramUrl && <a className="bf-btn bf-btn-ghost" href={ACADEMY.telegramUrl} {...ext}>انضم لقناة الأكاديمية على تيليغرام</a>}
              </div>
            ) : (
              <>
                <div className="bf-field">
                  <label htmlFor="ac-name">الاسم الكامل</label>
                  <input id="ac-name" name="name" required autoComplete="name" maxLength={80} placeholder="مثال: علي حسين محمد" />
                </div>
                <div className="bf-field">
                  <label htmlFor="ac-gov">المحافظة</label>
                  <select id="ac-gov" name="governorate" required defaultValue="">
                    <option value="" disabled>اختر محافظتك</option>
                    {GOVERNORATES.map(g => <option key={g}>{g}</option>)}
                  </select>
                </div>
                <div className="bf-field">
                  <label htmlFor="ac-phone">رقم الواتساب</label>
                  <input
                    id="ac-phone"
                    name="whatsapp"
                    required
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    dir="ltr"
                    placeholder="07XX XXX XXXX"
                    pattern="[+0-9 ]{10,16}"
                    title="اكتب رقم الواتساب بالأرقام، مثل 07XXXXXXXXX"
                  />
                </div>
                <div className="bf-field">
                  <label htmlFor="ac-goal">هدفك من الورشة</label>
                  <textarea id="ac-goal" name="goal" rows={2} maxLength={300} placeholder="أريد أطبّق الذكاء الاصطناعي بمشروعي أو بشغلي الحر" />
                </div>
                <button type="submit" className="bf-btn bf-btn-amber bf-btn-block" disabled={status === 'sending'}>
                  {status === 'sending' ? 'جاري الإرسال…' : 'سجّلني بالورشة المجانية'}
                </button>
                {status === 'error' && <p className="bf-form-err" role="alert">صار خطأ بالإرسال. جرّب مرة ثانية بعد شوية.</p>}
              </>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

// ─── FAQ ────────────────────────────────────────────────────────────────────
export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="bf-sec" id="faq" aria-labelledby="bf-faq-title">
      <div className="bf-container" data-reveal>
        <div className="bf-sec-head">
          <div className="bf-eyebrow">الأسئلة الشائعة</div>
          <h2 id="bf-faq-title">إجابات واضحة قبل ما تراسلنا</h2>
        </div>
        <div className="bf-faq-list">
          {FAQ.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className={`bf-faq-item${isOpen ? ' is-open' : ''}`}>
                <h3>
                  <button
                    type="button"
                    className="bf-faq-btn"
                    id={`faq-q-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                  >
                    <span>{f.q}</span><Plus className="bf-faq-plus" aria-hidden="true" />
                  </button>
                </h3>
                <div className="bf-faq-ans" id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`} hidden={!isOpen}>
                  <p>{f.a}</p>
                </div>
              </div>
            );
          })}
        </div>
        <div className="bf-center">
          <a className="bf-btn bf-btn-ghost" href={waLink('السلام عليكم، عندي سؤال عن أنظمتكم:')} {...ext}><WhatsAppIcon />عندك سؤال ثاني؟ اسألنا على واتساب</a>
        </div>
      </div>
    </section>
  );
}

// ─── Footer & mobile bar ────────────────────────────────────────────────────
export function Footer() {
  const academyContact = ACADEMY.telegramUrl || (ACADEMY.whatsApp ? waLink('السلام عليكم، استفسار عن الأكاديمية', ACADEMY.whatsApp) : ACADEMY.siteUrl);
  return (
    <footer className="bf-footer">
      <div className="bf-container">
        <div className="bf-footer-grid">
          <div className="bf-footer-col">
            <a href="#top" className="bf-brand bf-brand-foot"><BrandMark /><span>بغداد المستقبل AI</span></a>
            <p className="bf-muted">بنية ذكاء اصطناعي وأتمتة صُنعت في بغداد لأصحاب الأعمال في العراق والخليج.</p>
            <div className="bf-socials">
              {SOCIALS.map(s => <a key={s.label} href={s.href} {...ext} aria-label={s.label} title={s.label}>{socialIcons[s.label]}</a>)}
            </div>
          </div>
          <div className="bf-footer-col">
            <h3>التصفح</h3>
            <ul>
              <li><a href="#workspace">جرّب مباشرة</a></li>
              <li><a href="#systems">الأنظمة الجاهزة</a></li>
              <li><a href="#work">أعمالنا</a></li>
              <li><a href="#pricing">الباقات</a></li>
              <li><a href="#faq">الأسئلة الشائعة</a></li>
            </ul>
          </div>
          <div className="bf-footer-col">
            <h3>المنتجات والتواصل</h3>
            <ul>
              <li><a href={waLink(WA_MESSAGES.general)} {...ext}>واتساب المبيعات</a></li>
              {CONTACT.phone && <li><a href={tel(CONTACT.phone)} dir="ltr">{CONTACT.phone}</a></li>}
              <li><a href={LINKS.wakeelSite} {...ext}>منصة وكيل ↗</a></li>
              <li><a href={LINKS.virtualHQ} {...ext}>المقر الافتراضي ↗</a></li>
            </ul>
          </div>
          <div className="bf-footer-col">
            <h3>الفروع والأكاديمية</h3>
            <ul>
              <li>{CONTACT.address || 'بغداد، العراق'}</li>
              {CONTACT.branch && <li>{CONTACT.branch}</li>}
              <li><a href="#academy">الورشة المجانية</a></li>
              <li><a href={academyContact} {...ext}>تواصل الأكاديمية ↗</a></li>
            </ul>
          </div>
        </div>
        <div className="bf-footer-bottom">
          <span>© 2026 بغداد المستقبل للذكاء الاصطناعي — Baghdad Future AI</span>
          <span><a href={LINKS.privacy}>سياسة الخصوصية</a> • <a href={LINKS.terms}>الشروط والأحكام</a></span>
        </div>
      </div>
    </footer>
  );
}

export function MobileBar() {
  return (
    <div className="bf-mobile-bar">
      <a className="bf-btn bf-btn-emerald bf-btn-block" href={wakeelDemoLink()} {...ext}><WhatsAppIcon />جرّب وكيل 3 أيام مجاناً عبر واتساب</a>
    </div>
  );
}
