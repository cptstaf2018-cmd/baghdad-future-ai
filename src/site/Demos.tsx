import { useEffect, useState } from 'react';
import { WAKEEL_DEMO } from '@/data/content';
import { useLang } from './i18n';

const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Steps 0..n on a timer while `play` is true; jumps to the end for reduced motion. */
function useSteps(n: number, play: boolean, delays: number[], loopAfter = 0) {
  const [step, setStep] = useState(0);
  const [cycle, setCycle] = useState(0);
  useEffect(() => {
    if (!play) return;
    if (reduced()) { setStep(n); return; }
    setStep(0);
    const timers: number[] = [];
    let acc = 0;
    for (let i = 1; i <= n; i++) {
      acc += delays[Math.min(i - 1, delays.length - 1)];
      timers.push(window.setTimeout(() => setStep(i), acc));
    }
    if (loopAfter) timers.push(window.setTimeout(() => setCycle(c => c + 1), acc + loopAfter));
    return () => timers.forEach(clearTimeout);
  }, [play, n, cycle, loopAfter, delays]);
  return { step, replay: () => setCycle(c => c + 1) };
}

function SampleTag() {
  const { t } = useLang();
  return <span className="bf-sample">{t({ ar: 'عرض توضيحي • بيانات تجريبية', en: 'Demo • sample data' })}</span>;
}

// ─── Wakeel: WhatsApp conversation ──────────────────────────────────────────
const WAKEEL_DELAYS = [500, 1500, 1400, 1500];

export function WakeelDemo({ play }: { play: boolean }) {
  const { t, lang } = useLang();
  const { step } = useSteps(WAKEEL_DEMO.length, play, WAKEEL_DELAYS, 4200);
  const next = WAKEEL_DEMO[step];
  const typing = play && step < WAKEEL_DEMO.length && next?.from === 'bot';

  return (
    <div className="bf-device bf-phone bf-wa">
      <div className="bf-wa-status" aria-hidden="true"><span>9:41</span><span className="bf-wa-sys"><i /><i /><i /></span></div>
      <div className="bf-phone-head bf-wa-head">
        <svg className="bf-wa-back" viewBox="0 0 24 24" aria-hidden="true"><path d="M15.5 5 9 12l6.5 7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        <span className="bf-avatar bf-wa-avatar" aria-hidden="true">ن</span>
        <div className="bf-wa-who">
          <strong>{t({ ar: 'متجر النخلة', en: 'Al-Nakhla Store' })}</strong>
          <small>{typing ? t({ ar: 'يكتب…', en: 'typing…' }) : t({ ar: 'متصل الآن', en: 'online' })}</small>
        </div>
        <span className="bf-wa-icons" aria-hidden="true">
          <svg viewBox="0 0 24 24"><path d="M15 10.5V7a1.5 1.5 0 0 0-1.5-1.5h-9A1.5 1.5 0 0 0 3 7v10a1.5 1.5 0 0 0 1.5 1.5h9A1.5 1.5 0 0 0 15 17v-3.5l5 3.5v-10z" fill="currentColor" /></svg>
          <svg viewBox="0 0 24 24"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" fill="currentColor" /></svg>
          <svg viewBox="0 0 24 24"><circle cx="12" cy="5" r="1.8" fill="currentColor" /><circle cx="12" cy="12" r="1.8" fill="currentColor" /><circle cx="12" cy="19" r="1.8" fill="currentColor" /></svg>
        </span>
      </div>
      <div className="bf-chat bf-wa-chat" role="log" aria-label={t({ ar: 'محادثة تجريبية', en: 'Sample conversation' })} dir="rtl">
        <p className="bf-wa-chip">{t({ ar: 'عرض توضيحي • بيانات تجريبية', en: 'Demo • sample data' })}</p>
        {WAKEEL_DEMO.slice(0, step).map((m, i) => (
          <div key={i} className={`bf-bubble ${m.from === 'bot' ? 'is-bot' : 'is-customer'}`}>
            <span lang="ar">{m.text.ar}</span>
            {lang === 'en' && <small lang="en" dir="ltr">{m.text.en}</small>}
            <time>{`9:4${i + 1}`}{m.from !== 'bot' && <svg className="bf-wa-ticks" viewBox="0 0 18 11" aria-hidden="true"><path d="m1 6 3.2 3.2L11 2.4M7 9.2 7.6 9.8 15 2.4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>}</time>
          </div>
        ))}
        {typing && <div className="bf-bubble is-bot is-typing" aria-label={t({ ar: 'وكيل يكتب', en: 'Wakeel is typing' })}><i /><i /><i /></div>}
      </div>
      <div className="bf-phone-input bf-wa-input" aria-hidden="true">
        <span><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.7" /><circle cx="9" cy="10" r="1.2" fill="currentColor" /><circle cx="15" cy="10" r="1.2" fill="currentColor" /><path d="M8.5 14.2a4 4 0 0 0 7 0" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" /></svg>{t({ ar: 'مراسلة', en: 'Message' })}</span>
        <b><svg viewBox="0 0 24 24"><path d="M12 15a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.92V21h2v-2.08A7 7 0 0 0 19 12z" fill="currentColor" /></svg></b>
      </div>
    </div>
  );
}

// ─── Masar: school dashboard ────────────────────────────────────────────────
const MASAR_DELAYS = [400, 700, 700, 700, 900];

export function MasarDemo({ play }: { play: boolean }) {
  const { t } = useLang();
  const { step } = useSteps(5, play, MASAR_DELAYS, 5000);
  const rows = [
    { n: { ar: 'علي حسين', en: 'Ali Hussein' }, c: { ar: 'الخامس ب', en: 'Grade 5B' }, time: '7:38' },
    { n: { ar: 'زينب كريم', en: 'Zainab Kareem' }, c: { ar: 'الثالث أ', en: 'Grade 3A' }, time: '7:41' },
    { n: { ar: 'مصطفى عادل', en: 'Mustafa Adel' }, c: { ar: 'السادس أ', en: 'Grade 6A' }, time: '7:44' },
  ];
  return (
    <div className="bf-device bf-window bf-masar">
      <div className="bf-win-bar"><i /><i /><i /><span>{t({ ar: 'مسار — مدرسة النور الأهلية', en: 'Masar — Al-Noor Private School' })}</span><SampleTag /></div>
      <div className="bf-win-body">
        <aside className="bf-win-side" aria-hidden="true">
          {[{ ar: 'الطلاب', en: 'Students' }, { ar: 'الحضور', en: 'Attendance' }, { ar: 'الأقساط', en: 'Tuition' }, { ar: 'أولياء الأمور', en: 'Parents' }].map((l, i) => (
            <span key={i} className={i === 1 ? 'is-on' : undefined}>{t(l)}</span>
          ))}
        </aside>
        <div className="bf-win-main">
          <div className="bf-tiles">
            <div><small>{t({ ar: 'الحضور اليوم', en: 'Present today' })}</small><b>412<em>/430</em></b></div>
            <div><small>{t({ ar: 'أقساط مستلمة', en: 'Tuition received' })}</small><b>{t({ ar: '18.6 مليون', en: '18.6M' })}<em>{t({ ar: ' د.ع', en: ' IQD' })}</em></b></div>
            <div><small>{t({ ar: 'رسائل أولياء الأمور', en: 'Parent messages' })}</small><b>37</b></div>
          </div>
          <div className="bf-list">
            <div className="bf-list-head"><span>{t({ ar: 'دخول البوابة', en: 'Gate check-ins' })}</span><span className="bf-live">{t({ ar: 'مباشر', en: 'Live' })}</span></div>
            {rows.map((r, i) => (
              <div key={i} className={`bf-row${step > i ? ' is-in' : ''}`}>
                <span className="bf-row-av" aria-hidden="true">{t(r.n).charAt(0)}</span>
                <span><b>{t(r.n)}</b><small>{t(r.c)}</small></span>
                <span className="bf-chip-ok">{t({ ar: 'حاضر', en: 'Present' })} {r.time}</span>
              </div>
            ))}
            <div className={`bf-row${step > 3 ? ' is-in' : ''}`}>
              <span className="bf-row-av is-pay" aria-hidden="true">د</span>
              <span><b>{t({ ar: 'قسط الفصل الثاني', en: 'Second-term tuition' })}</b><small>{t({ ar: 'زينب كريم • وصل 1184', en: 'Zainab Kareem • receipt 1184' })}</small></span>
              <span className="bf-chip-pay">750,000 {t({ ar: 'د.ع', en: 'IQD' })}</span>
            </div>
          </div>
          <div className={`bf-toast${step > 4 ? ' is-in' : ''}`}>
            <b>{t({ ar: 'واتساب ← ولي الأمر', en: 'WhatsApp → parent' })}</b>
            {t({ ar: 'وصل علي إلى المدرسة الساعة 7:38 صباحاً.', en: 'Ali arrived at school at 7:38 am.' })}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── CareCar: service center ────────────────────────────────────────────────
const CAR_DELAYS = [400, 700, 700, 800, 900];

export function CareCarDemo({ play }: { play: boolean }) {
  const { t } = useLang();
  const { step } = useSteps(5, play, CAR_DELAYS, 5000);
  const appts = [
    { time: '10:00', car: { ar: 'تويوتا كامري 2019', en: 'Toyota Camry 2019' }, svc: { ar: 'تبديل زيت + فلتر', en: 'Oil + filter change' }, s: 'done' },
    { time: '11:30', car: { ar: 'كيا سبورتاج 2021', en: 'Kia Sportage 2021' }, svc: { ar: 'إطارات + ميزان', en: 'Tyres + alignment' }, s: 'now' },
    { time: '13:00', car: { ar: 'هيونداي النترا 2018', en: 'Hyundai Elantra 2018' }, svc: { ar: 'فحص تكييف', en: 'A/C check' }, s: 'next' },
  ];
  const status: Record<string, { ar: string; en: string }> = {
    done: { ar: 'منجز', en: 'Done' }, now: { ar: 'قيد العمل', en: 'In progress' }, next: { ar: 'بانتظار', en: 'Waiting' },
  };
  return (
    <div className="bf-device bf-window bf-car">
      <div className="bf-win-bar"><i /><i /><i /><span>{t({ ar: 'كير كار — مركز الرافدين', en: 'CareCar — Al-Rafidain Center' })}</span><SampleTag /></div>
      <div className="bf-car-grid">
        <div className="bf-list">
          <div className="bf-list-head"><span>{t({ ar: 'مواعيد اليوم', en: "Today's appointments" })}</span></div>
          {appts.map((a, i) => (
            <div key={i} className={`bf-row${step > i ? ' is-in' : ''}`}>
              <span className="bf-time">{a.time}</span>
              <span><b>{t(a.car)}</b><small>{t(a.svc)}</small></span>
              <span className={`bf-st bf-st-${a.s}`}>{t(status[a.s])}</span>
            </div>
          ))}
        </div>
        <div className={`bf-car-card${step > 3 ? ' is-in' : ''}`}>
          <div className="bf-plate" dir="ltr">BGD · 12345</div>
          <b>{t({ ar: 'تويوتا كامري 2019', en: 'Toyota Camry 2019' })}</b>
          <ol className="bf-history">
            <li><span>{t({ ar: 'اليوم', en: 'Today' })}</span>{t({ ar: 'تبديل زيت + فلتر', en: 'Oil + filter change' })}</li>
            <li><span>{t({ ar: 'قبل 3 أشهر', en: '3 months ago' })}</span>{t({ ar: 'تبديل إطارات أمامية', en: 'Front tyres replaced' })}</li>
            <li><span>{t({ ar: 'قبل 6 أشهر', en: '6 months ago' })}</span>{t({ ar: 'صيانة تكييف', en: 'A/C service' })}</li>
          </ol>
          <div className="bf-invoice"><span>{t({ ar: 'وصل رقم 2041', en: 'Invoice #2041' })}</span><b>45,000 {t({ ar: 'د.ع', en: 'IQD' })}</b></div>
        </div>
      </div>
      <div className={`bf-toast${step > 4 ? ' is-in' : ''}`}>
        <b>{t({ ar: 'تذكير واتساب مجدول', en: 'WhatsApp reminder scheduled' })}</b>
        {t({ ar: 'موعد تبديل الزيت القادم بعد 5,000 كم.', en: 'Next oil change due in 5,000 km.' })}
      </div>
    </div>
  );
}

// ─── Sanad: voice → official letter ─────────────────────────────────────────
const COMMAND = 'سند، اكتب كتاب شكر لمديرية التربية على تعاونهم';
const LETTER = [
  'إلى / مديرية التربية المحترمة',
  'م / شكر وتقدير',
  'تحية طيبة…',
  'نتقدم إليكم بخالص الشكر والتقدير على تعاونكم المستمر وجهودكم في إنجاز المعاملات، متمنين لكم دوام التوفيق.',
  'مع فائق الاحترام',
];

export function SanadDemo({ play }: { play: boolean }) {
  const { t, lang } = useLang();
  const [chars, setChars] = useState(0);
  const [lines, setLines] = useState(0);
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    if (!play) return;
    if (reduced()) { setChars(COMMAND.length); setLines(LETTER.length); return; }
    setChars(0); setLines(0);
    let c = 0, l = 0;
    const timers: number[] = [];
    const typer = window.setInterval(() => {
      c += 2; setChars(Math.min(c, COMMAND.length));
      if (c >= COMMAND.length) {
        clearInterval(typer);
        const liner = window.setInterval(() => {
          l += 1; setLines(l);
          if (l >= LETTER.length) { clearInterval(liner); timers.push(window.setTimeout(() => setCycle(x => x + 1), 4500)); }
        }, 520);
        timers.push(liner);
      }
    }, 45);
    timers.push(typer);
    return () => timers.forEach(id => { clearInterval(id); clearTimeout(id); });
  }, [play, cycle]);

  const listening = chars < COMMAND.length;
  return (
    <div className="bf-device bf-window bf-sanad">
      <div className="bf-win-bar"><i /><i /><i /><span>{t({ ar: 'سند — Windows', en: 'Sanad — Windows' })}</span><SampleTag /></div>
      <div className="bf-sanad-body">
        <div className="bf-voice">
          <span className={`bf-mic${listening ? ' is-on' : ''}`} aria-hidden="true">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5 11a7 7 0 0 0 14 0M12 18v3" /></svg>
          </span>
          <div className={`bf-wave${listening ? ' is-on' : ''}`} aria-hidden="true">{Array.from({ length: 18 }, (_, i) => <i key={i} style={{ animationDelay: `${(i % 6) * 90}ms` }} />)}</div>
          <p className="bf-command" dir="rtl" lang="ar">
            «{COMMAND.slice(0, chars)}{listening && <span className="bf-caret" />}»
          </p>
          {lang === 'en' && <small className="bf-gloss">“Sanad, write a thank-you letter to the Directorate of Education for their cooperation.”</small>}
        </div>
        <div className="bf-paper" dir="rtl" lang="ar">
          <div className="bf-letterhead"><b>شركة الرافدين التجارية</b><span>العدد: 412 &nbsp; التاريخ: 15/12/2026</span></div>
          {LETTER.slice(0, lines).map((l, i) => <p key={i} className={i < 2 ? 'is-strong' : undefined}>{l}</p>)}
          {lines === 0 && <p className="bf-paper-wait">{t({ ar: 'بانتظار أمرك…', en: 'Waiting for your command…' })}</p>}
          <div className={`bf-print${lines >= LETTER.length ? ' is-in' : ''}`}>{t({ ar: 'جاهز للطباعة', en: 'Ready to print' })}</div>
        </div>
      </div>
    </div>
  );
}
