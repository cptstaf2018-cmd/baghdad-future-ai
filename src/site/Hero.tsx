import { useEffect, useRef, useState, type FormEvent } from 'react';
import { CATEGORIES, LIVE_DEMO, wakeelDemoLink } from '@/data/landingData';

const ext = { target: '_blank', rel: 'noopener noreferrer' } as const;
const clinicName = CATEGORIES.flatMap(c => c.products).find(p => p.id === 'clinic')?.name ?? 'كلينيك';

type Msg = { id: number; from: 'in' | 'out'; who: string; text: string };

/** Very small keyword matcher for the demo chat. It is labelled as a simulation in the UI. */
function demoReply(q: string): { a: string; order: boolean } {
  if (/توصيل|بصره|بصرة|نجف|كربلاء|اربيل|أربيل|موصل|كركوك/.test(q))
    return { a: 'التوصيل داخل بغداد 5,000 د.ع وباقي المحافظات 6,000 د.ع ويوصل لباب البيت. تحب تثبّت طلب؟', order: false };
  if (/طلب|أريد|اريد|احجز|ثبت|ثبّت|عنوان|منصور|كرادة/.test(q))
    return { a: 'تم تثبيت طلبك ✅ ووصل إشعار فوري للإدارة حتى يتجهز.', order: true };
  if (/سعر|بيش|شكد|بكم|كم|خصم/.test(q))
    return { a: 'السعر 35,000 د.ع. دزلي منطقتك ورقمك حتى نجهزه إلك.', order: false };
  return { a: 'هلا بيك عيني! هذي محاكاة توضح شلون يرد وكيل بلهجتك. نربطه بمتجرك خلال 24 ساعة وتجربه 3 أيام مجاناً.', order: false };
}

function WakeelPane() {
  const [msgs, setMsgs] = useState<Msg[]>(() =>
    LIVE_DEMO.opening.map((m, i) => ({ id: i, from: m.from, who: m.from === 'in' ? 'زبون' : 'وكيل', text: m.text })));
  const [orders, setOrders] = useState(0);
  const [busy, setBusy] = useState(false);
  const [input, setInput] = useState('');
  const log = useRef<HTMLDivElement>(null);
  const nextId = useRef(100);

  useEffect(() => {
    // Scroll only the chat box, never the page.
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [msgs]);

  const send = (q: string, preset?: { a: string; order: boolean }) => {
    q = q.trim();
    if (busy || !q) return;
    setBusy(true);
    const typingId = nextId.current + 1;
    nextId.current += 2;
    setMsgs(m => [...m, { id: typingId - 1, from: 'in', who: 'إنت', text: q }, { id: typingId, from: 'out', who: 'وكيل', text: 'يكتب الآن…' }]);
    const reply = preset ?? demoReply(q);
    window.setTimeout(() => {
      setMsgs(m => m.map(x => (x.id === typingId ? { ...x, who: 'وكيل — رد تلقائي', text: reply.a } : x)));
      if (reply.order) setOrders(n => n + 1);
      setBusy(false);
    }, 450);
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    send(input);
    setInput('');
  };

  return (
    <div className="bf-ws-pane">
      <div className="bf-ws-panel">
        <div className="bf-ws-panel-head">
          <strong>جرّب محادثة «وكيل» بنفسك</strong>
          <span className="bf-accent-txt" aria-live="polite">طلبات المحاكاة: {orders}</span>
        </div>
        <div className="bf-chat-log" ref={log} aria-live="polite">
          {msgs.map(m => (
            <div key={m.id} className={`bf-msg bf-msg-${m.from}`}><small>{m.who}</small>{m.text}</div>
          ))}
        </div>
        <div>
          <div className="bf-chip-row">
            {LIVE_DEMO.chips.map(c => (
              <button key={c.label} type="button" className="bf-sim-chip" onClick={() => send(c.q, { a: c.a, order: c.order })}>{c.label}</button>
            ))}
          </div>
          <form className="bf-chat-form" onSubmit={onSubmit}>
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              maxLength={140}
              aria-label="اكتب رسالة تجريبية"
              placeholder="اكتب سؤال بالعراقي (مثلاً: شكد التوصيل للبصرة؟)"
            />
            <button type="submit" className="bf-chat-send" disabled={busy}>إرسال</button>
          </form>
        </div>
      </div>

      <div className="bf-ws-panel">
        <strong className="bf-ws-title">شنو يسوي وكيل بمتجرك</strong>
        <div className="bf-tel-list">
          <div className="bf-tel-item"><span>سرعة الرد</span><strong className="bf-accent-txt">خلال ثوانٍ، 24/7</strong></div>
          <div className="bf-tel-item"><span>اللهجة</span><strong>عراقي (بغداد والمحافظات)</strong></div>
          <div className="bf-tel-item"><span>التجهيز والربط</span><strong className="bf-accent-txt">مجاناً خلال 24 ساعة</strong></div>
          <div className="bf-tel-item"><span>التجربة قبل الدفع</span><strong>3 أيام مجانية كاملة</strong></div>
        </div>
        <a href={wakeelDemoLink()} {...ext} className="bf-btn bf-btn-emerald bf-mt">اربط وكيل بمتجرك الآن</a>
      </div>
    </div>
  );
}

function SanadPane() {
  const [shown, setShown] = useState(0);
  const timer = useRef<number>();
  const text = LIVE_DEMO.sanadLetter;

  useEffect(() => () => window.clearInterval(timer.current), []);

  const run = () => {
    window.clearInterval(timer.current);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setShown(text.length); return; }
    setShown(0);
    timer.current = window.setInterval(() => {
      setShown(n => {
        const next = n + 2;
        if (next >= text.length) window.clearInterval(timer.current);
        return Math.min(next, text.length);
      });
    }, 24);
  };

  return (
    <div className="bf-ws-pane">
      <div className="bf-ws-panel">
        <div>
          <strong className="bf-ws-title">جرّب أمر «سند» الصوتي على ويندوز</strong>
          <p className="bf-ws-note">اضغط الزر وشوف شلون يحوّل «سند» كلامك العراقي لكتاب رسمي منسّق جاهز للطباعة على الفورما.</p>
        </div>
        <div className="bf-tel-item bf-mb">
          <span>الأمر الصوتي:</span>
          <span className="bf-accent-txt">«سند، اكتب كتاب شكر للمديرية...»</span>
        </div>
        <button type="button" className="bf-btn bf-btn-emerald" onClick={run}>▶ شغّل الأمر الصوتي الآن</button>
      </div>
      <div className="bf-doc-paper" aria-live="polite">
        <div className="bf-doc-head"><span>فورما مؤسستك الرسمية</span><span>محاكاة</span></div>
        {shown === 0 ? (
          <p className="bf-muted">اضغط «شغّل الأمر الصوتي الآن» حتى تشوف الكتاب ينكتب تلقائياً...</p>
        ) : (
          <p className="bf-doc-text">{text.slice(0, shown)}{shown < text.length && <span className="bf-cursor" />}</p>
        )}
      </div>
    </div>
  );
}

function ClinicPane() {
  return (
    <div className="bf-ws-pane">
      <div className="bf-ws-panel">
        <strong className="bf-ws-title">حجز العيادات التلقائي — {clinicName}</strong>
        <div className="bf-tel-list">
          <div className="bf-tel-item"><span>04:30 م — حجز مراجع</span><span className="bf-accent-txt">مؤكد عبر واتساب</span></div>
          <div className="bf-tel-item"><span>05:00 م — تذكير موعد</span><span className="bf-accent-txt">يُرسل تلقائياً</span></div>
          <div className="bf-tel-item"><span>المختبر والصيدلية</span><span>جرد وتقارير يومية</span></div>
        </div>
      </div>
      <div className="bf-ws-panel">
        <strong className="bf-ws-title">إدارة المدارس الأهلية — مسار</strong>
        <div className="bf-tel-list">
          <div className="bf-tel-item"><span>هويات الباركود والحضور</span><span className="bf-accent-txt">إشعار ولي الأمر</span></div>
          <div className="bf-tel-item"><span>الأقساط والرواتب</span><span>حسابات منظّمة</span></div>
          <div className="bf-tel-item"><span>التجهيز والتدريب</span><span>مجاناً خلال 24 ساعة</span></div>
        </div>
      </div>
    </div>
  );
}

const PANES = [
  { id: 'wakeel', label: 'وكيل — مبيعات واتساب', Pane: WakeelPane },
  { id: 'sanad', label: 'سند — الكتب الرسمية بالصوت', Pane: SanadPane },
  { id: 'clinic', label: `${clinicName} / مسار — الإدارة`, Pane: ClinicPane },
];

export default function Hero() {
  const [active, setActive] = useState(PANES[0].id);
  const Current = PANES.find(p => p.id === active)!.Pane;

  return (
    <section className="bf-hero" id="workspace" aria-labelledby="bf-hero-title">
      <div className="bf-container">
        <div className="bf-hero-copy">
          <div className="bf-eyebrow"><span className="bf-dot" />بغداد وأربيل • أنظمة ذكاء اصطناعي باللهجة العراقية</div>
          <h1 id="bf-hero-title">بنية ذكاء اصطناعي تفهم لهجتك، <span className="bf-aurora-text">تبيع وتدير عنك 24/7</span></h1>
          <p className="bf-hero-sub">
            الزبون العراقي يكتب «شكد التوصيل؟» و«بيش هذا؟». أنظمتنا ترد عليه خلال ثوانٍ، تثبّت الطلبات، وتكتب كتبك الرسمية بالصوت العراقي — ونجهزها لك خلال 24 ساعة.
          </p>
          <div className="bf-hero-cta">
            <a href={wakeelDemoLink()} {...ext} className="bf-btn bf-btn-emerald">جرّب 3 أيام مجاناً عبر واتساب</a>
            <a href="#systems" className="bf-btn bf-btn-ghost">اختر النظام المناسب لنشاطك</a>
          </div>
        </div>

        <div className="bf-workspace" data-reveal>
          <div className="bf-workspace-shell">
            <div className="bf-ws-topbar">
              <div className="bf-ws-dots" aria-hidden="true"><i /><i /><i /></div>
              <div className="bf-ws-switcher" role="tablist" aria-label="اختر النظام للتجربة">
                {PANES.map(p => (
                  <button
                    key={p.id}
                    type="button"
                    role="tab"
                    id={`bf-ws-tab-${p.id}`}
                    aria-selected={active === p.id}
                    aria-controls="bf-ws-body"
                    className={`bf-ws-tab${active === p.id ? ' is-active' : ''}`}
                    onClick={() => setActive(p.id)}
                  >{p.label}</button>
                ))}
              </div>
              <span className="bf-ws-flag">محاكاة تفاعلية • جرّبها بيدك</span>
            </div>
            <div className="bf-ws-body" id="bf-ws-body" role="tabpanel" aria-labelledby={`bf-ws-tab-${active}`}>
              <Current />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
