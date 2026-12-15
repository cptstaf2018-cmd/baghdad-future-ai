import { useState, type FormEvent } from 'react';
import {
  ACADEMY,
  CONTACT,
  FAQ,
  FOUNDER,
  GOVERNORATES,
  LINKS,
  SOCIALS,
  TRUST,
  WA_MESSAGES,
  waLink,
} from '@/data/landingData';
import {
  Award, BadgeCheck, Banknote, Building2, CalendarDays, GraduationCap, Headphones, MapPin,
  MessageCircle, Phone, Rocket, Smartphone, Users, Wallet, Wrench, type LucideIcon,
} from 'lucide-react';
import { CheckIcon, LogoMark, WhatsAppIcon } from './icons';
import { socialIcons } from './socials';

const ext = { target: '_blank', rel: 'noopener noreferrer' } as const;

// ─── 3. Trust bar ───────────────────────────────────────────────────────────
const PAY_ICONS: LucideIcon[] = [Smartphone, Wallet, Banknote, Headphones];
export function TrustBar() {
  return (
    <section className="bf-trust" aria-labelledby="bf-trust-title">
      <div className="bf-wrap" data-reveal>
        <h2 id="bf-trust-title">{TRUST.title}</h2>
        <ul className="bf-chips">
          {TRUST.clients.map(c => <li key={c} className="bf-chip"><Building2 aria-hidden="true" />{c}</li>)}
          <li className="bf-chip bf-chip-accent"><MapPin aria-hidden="true" />{TRUST.founded}</li>
        </ul>
        <p className="bf-offer"><BadgeCheck aria-hidden="true" />{TRUST.offer}</p>
        <ul className="bf-payments" aria-label="طرق الدفع والدعم">
          <li className="bf-payments-lab">دفع محلي مرن:</li>
          {TRUST.payments.map((p, i) => {
            const Icon = PAY_ICONS[i] ?? Wallet;
            return <li key={p}><Icon aria-hidden="true" />{p}</li>;
          })}
        </ul>
      </div>
    </section>
  );
}

// ─── 5. Done-for-you onboarding ─────────────────────────────────────────────
const STEP_ICONS: LucideIcon[] = [MessageCircle, Wrench, Rocket];

const STEPS = [
  { title: 'دز لنا تفاصيل شغلك على واتساب', body: 'قائمة بـ 5 منتجات، أو قائمة أسعار، أو طبيعة عيادتك أو مكتبك. بس هذا.' },
  { title: 'نربطه ونجهزه لك خلال 24 ساعة', body: 'فريقنا يبرمج الردود والنظام عنك، بدون أي تعب تقني منك.' },
  { title: 'جرّب بنفسك 3 أيام قبل الدفع', body: 'شوف النظام يشتغل ويا زبائنك فعلياً، وإذا عجبك اشترك.' },
];

export function Onboarding() {
  return (
    <section className="bf-sec bf-sec-alt" id="how" aria-labelledby="bf-how-title">
      <div className="bf-wrap">
        <header className="bf-sec-head" data-reveal>
          <span className="bf-eyebrow">بدون تسجيل وبدون إعداد</span>
          <h2 id="bf-how-title">ما عندك وقت للتسجيل والإعداد؟ إحنا نجهزلك كلشي مجاناً</h2>
        </header>
        <ol className="bf-steps">
          {STEPS.map((s, i) => (
            <li key={s.title} className="bf-step" data-reveal style={{ transitionDelay: `${i * 90}ms` }}>
              <span className="bf-step-n" aria-hidden="true">{(() => { const Icon = STEP_ICONS[i]; return <Icon />; })()}<b>{i + 1}</b></span>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </li>
          ))}
        </ol>
        <div className="bf-center">
          <a className="bf-btn bf-btn-wa bf-btn-lg" href={waLink(WA_MESSAGES.doneForYou)} {...ext}>
            <WhatsAppIcon />دز تفاصيل شغلك هسه
          </a>
        </div>
      </div>
    </section>
  );
}

// ─── 6. Founder ─────────────────────────────────────────────────────────────
export function Founder() {
  return (
    <section className="bf-sec" id="founder" aria-labelledby="bf-founder-title">
      <div className="bf-wrap">
      <div className="bf-founder" data-reveal>
        <div className="bf-founder-photo">
          {FOUNDER.photo
            ? <img src={FOUNDER.photo} alt={FOUNDER.name} loading="lazy" decoding="async" width="480" height="560" />
            : <span aria-hidden="true">س</span>}
          <em className="bf-founder-tag"><MapPin aria-hidden="true" />بغداد، العراق</em>
        </div>
        <div>
          <span className="bf-eyebrow">من بغداد، مو موقع مجهول</span>
          <h2 id="bf-founder-title">تشتغل ويا فريق عراقي حقيقي في بغداد، مو موقع مجهول</h2>
          <p className="bf-founder-name"><strong>{FOUNDER.name}</strong> — {FOUNDER.role}</p>
          {FOUNDER.story.map(s => <p key={s} className="bf-founder-story">{s}</p>)}
          <ul className="bf-founder-facts">
            <li>
              <MapPin aria-hidden="true" /><span>العنوان</span>
              {CONTACT.mapsUrl
                ? <a href={CONTACT.mapsUrl} {...ext}>{CONTACT.address || 'بغداد، العراق'}</a>
                : <>{CONTACT.address || 'بغداد، العراق'}</>}
            </li>
            {CONTACT.branch && (
              <li><MapPin aria-hidden="true" /><span>فرع ثاني</span>{CONTACT.branch}</li>
            )}
            {CONTACT.phone && (
              <li><Phone aria-hidden="true" /><span>الهاتف</span><a href={`tel:${CONTACT.phone.replace(/\s/g, '')}`} dir="ltr">{CONTACT.phone}</a></li>
            )}
            <li><CalendarDays aria-hidden="true" /><span>التأسيس</span>2023</li>
          </ul>
          <div className="bf-founder-acts">
            <a className="bf-btn bf-btn-wa" href={waLink(WA_MESSAGES.founder)} {...ext}><WhatsAppIcon />احجي ويانا مباشرة</a>
            <a className="bf-btn bf-btn-ghost" href={LINKS.founderFacebook} {...ext}>صفحة كابتن سعد على فيسبوك</a>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}

// ─── 7. Academy ─────────────────────────────────────────────────────────────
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
        'السلام عليكم، أريد أسجل بورشة أكاديمية بغداد المستقبل المجانية (6 أيام).',
        `الاسم: ${data.name}`,
        `المحافظة: ${data.governorate}`,
        `رقم الواتساب: ${data.whatsapp}`,
        `هدفي من الورشة: ${data.goal || '—'}`,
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
    <section className="bf-academy" id="academy" aria-labelledby="bf-academy-title">
      <div className="bf-wrap bf-academy-grid" data-reveal>
        <div>
          <span className="bf-pill bf-pill-gold"><GraduationCap aria-hidden="true" />{ACADEMY.seats} مقعداً فقط لكل دفعة • شهادة إتمام</span>
          <h2 id="bf-academy-title">أكاديمية بغداد المستقبل: ورشة تطبيقية مجانية ({ACADEMY.days} أيام أونلاين)</h2>
          <p>
            ما راح تدرس نظريات مملة. خلال {ACADEMY.days} أيام تطبيق عملي مباشر، تتعلم شلون تستخدم الذكاء الاصطناعي
            لصناعة الإعلانات، أتمتة ردود واتساب، وبناء مشاريع وخدمات تقدر تقدمها للسوق العراقي.
          </p>
          <ul className="bf-checks">
            <li><CheckIcon />صناعة إعلانات وصور وفيديو بالذكاء الاصطناعي</li>
            <li><CheckIcon />أتمتة ردود واتساب لمشروعك أو لزبائنك</li>
            <li><CheckIcon />بناء خدمة تقدر تبيعها بالسوق العراقي</li>
          </ul>
          <div className="bf-academy-stats">
            <span><CalendarDays aria-hidden="true" /><b>{ACADEMY.days} أيام</b> أونلاين</span>
            <span><Users aria-hidden="true" /><b>{ACADEMY.seats}</b> مقعد</span>
            <span><Award aria-hidden="true" /><b>شهادة</b> إتمام</span>
          </div>
          <p className="bf-academy-note">هذا القسم للتعلّم فقط، وتسجيله منفصل عن مبيعات الأنظمة.</p>
        </div>

        <form className="bf-form" onSubmit={onSubmit} aria-labelledby="bf-form-title">
          <h3 id="bf-form-title">احجز مقعدك بالدفعة الجاية</h3>
          {status === 'sent' ? (
            <div className="bf-form-done" role="status">
              <p><strong>وصل طلبك 🎉</strong></p>
              <p>راح نتواصل وياك على الواتساب قبل بداية الدفعة.</p>
              {ACADEMY.telegramUrl && <a className="bf-btn bf-btn-ghost" href={ACADEMY.telegramUrl} {...ext}>انضم لقناة الأكاديمية على تيليغرام</a>}
            </div>
          ) : (
            <>
              <label>
                <span>الاسم الكامل</span>
                <input name="name" required autoComplete="name" maxLength={80} />
              </label>
              <label>
                <span>المحافظة</span>
                <select name="governorate" required defaultValue="">
                  <option value="" disabled>اختر محافظتك</option>
                  {GOVERNORATES.map(g => <option key={g}>{g}</option>)}
                </select>
              </label>
              <label>
                <span>رقم الواتساب</span>
                <input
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
              </label>
              <label>
                <span>هدفك من الورشة</span>
                <textarea name="goal" rows={3} maxLength={300} placeholder="مثلاً: أريد أسوي إعلانات لمشروعي، أو أشتغل فريلانسر" />
              </label>
              <button className="bf-btn bf-btn-gold bf-btn-block" type="submit" disabled={status === 'sending'}>
                {status === 'sending' ? 'جاري الإرسال…' : 'سجّلني بالورشة المجانية'}
              </button>
              {status === 'error' && <p className="bf-form-err" role="alert">صار خطأ بالإرسال. جرّب مرة ثانية بعد شوية.</p>}
            </>
          )}
        </form>
      </div>
    </section>
  );
}

// ─── 8. FAQ ─────────────────────────────────────────────────────────────────
export function Faq() {
  return (
    <section className="bf-sec bf-sec-alt" id="faq" aria-labelledby="bf-faq-title">
      <div className="bf-wrap bf-narrow">
        <header className="bf-sec-head" data-reveal>
          <span className="bf-eyebrow">قبل ما تسأل</span>
          <h2 id="bf-faq-title">أسئلة أصحاب الشغل العراقيين</h2>
        </header>
        <div className="bf-faq" data-reveal>
          {FAQ.map((f, i) => (
            <details key={f.q} open={i === 0}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
        <div className="bf-center">
          <a className="bf-btn bf-btn-wa" href={waLink('السلام عليكم، عندي سؤال عن أنظمتكم:')} {...ext}>
            <WhatsAppIcon />عندك سؤال ثاني؟ اسألنا على واتساب
          </a>
        </div>
      </div>
    </section>
  );
}

// ─── 9. Footer & mobile bar ─────────────────────────────────────────────────
export function Footer() {
  const academyContact = ACADEMY.telegramUrl || (ACADEMY.whatsApp ? waLink('السلام عليكم، استفسار عن الأكاديمية', ACADEMY.whatsApp) : ACADEMY.siteUrl);
  return (
    <footer className="bf-footer">
      <div className="bf-wrap">
        <div className="bf-foot-grid">
          <div>
            <a className="bf-logo" href="#top"><LogoMark /><span>بغداد المستقبل <b>AI</b></span></a>
            <p>أنظمة ذكاء اصطناعي ومنصات جاهزة صُنعت في بغداد لأصحاب الشغل في العراق والخليج: ترد على زبائنك، ترتب مكتبك، وتدير مؤسستك.</p>
            <div className="bf-socials">
              {SOCIALS.map(s => (
                <a key={s.label} href={s.href} {...ext} aria-label={s.label} title={s.label}>{socialIcons[s.label]}</a>
              ))}
            </div>
          </div>
          <div>
            <h3>روابط سريعة</h3>
            <ul>
              <li><a href="#systems">الأنظمة الجاهزة</a></li>
              <li><a href="#work">أعمالنا</a></li>
              <li><a href="#academy">الأكاديمية المجانية</a></li>
              <li><a href="#founder">عن المؤسس</a></li>
              <li><a href="#faq">الأسئلة الشائعة</a></li>
            </ul>
          </div>
          <div>
            <h3>المبيعات والأنظمة</h3>
            <ul>
              <li><a href={waLink(WA_MESSAGES.general)} {...ext}>واتساب المبيعات</a></li>
              {CONTACT.phone && <li><a href={`tel:${CONTACT.phone.replace(/\s/g, '')}`} dir="ltr">{CONTACT.phone}</a></li>}
              <li><a href={LINKS.wakeelSite} {...ext}>موقع وكيل</a></li>
              <li><a href={LINKS.virtualHQ} {...ext}>المقر الافتراضي</a></li>
              <li>{CONTACT.address || 'بغداد، العراق'}</li>
              {CONTACT.branch && <li>{CONTACT.branch}</li>}
            </ul>
          </div>
          <div>
            <h3>الأكاديمية</h3>
            <ul>
              <li><a href="#academy">التسجيل بالورشة المجانية</a></li>
              <li><a href={academyContact} {...ext}>تواصل الأكاديمية</a></li>
            </ul>
          </div>
        </div>
        <div className="bf-foot-bottom">
          <span>© 2026 بغداد المستقبل للذكاء الاصطناعي</span>
          <span><a href={LINKS.privacy}>سياسة الخصوصية</a> • <a href={LINKS.terms}>الشروط والأحكام</a></span>
        </div>
      </div>
    </footer>
  );
}

export function MobileBar() {
  return (
    <div className="bf-mobile-bar">
      <a className="bf-btn bf-btn-wa bf-btn-block" href={waLink(WA_MESSAGES.general)} {...ext}>
        <WhatsAppIcon />جرّب الآن على واتساب
      </a>
    </div>
  );
}
