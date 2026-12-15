import { MARQUEE, TRUST } from '@/data/landingData';
import { BarChart3, CalendarDays, Check, FileText, MessageSquare, Mic, type LucideIcon } from 'lucide-react';

// ─── Trust strip ────────────────────────────────────────────────────────────
export function TrustStrip() {
  return (
    <section className="bf-trust-strip" aria-label="عملاؤنا وطرق الدفع" data-reveal>
      <div className="bf-container bf-trust-row">
        <p className="bf-trust-lead">مؤسسات عراقية وثقت بخبراتنا منذ 2023 • بغداد وأربيل</p>
        <ul className="bf-client-pills">
          {TRUST.clients.map(c => <li key={c} className="bf-client-pill">{c}</li>)}
          <li className="bf-client-pill bf-client-pill-accent">{TRUST.payments.slice(0, 3).join(' • ')}</li>
        </ul>
      </div>
    </section>
  );
}

// ─── Example-requests marquee ───────────────────────────────────────────────
export function Marquee() {
  return (
    <section className="bf-marquee-sec" aria-label="أمثلة لطلبات تفهمها أنظمتنا">
      <div className="bf-marquee">
        {MARQUEE.map((row, r) => (
          <div key={r} className={`bf-marquee-track${r % 2 ? ' is-rev' : ''}`}>
            {/* The row is duplicated so the loop is seamless; the copy is hidden from screen readers. */}
            {[0, 1].map(copy => row.map(([tag, text]) => (
              <div key={`${copy}-${tag}-${text}`} className="bf-mq-card" aria-hidden={copy === 1 || undefined}>
                <span className="bf-mq-tag">{tag}</span>{text}
              </div>
            )))}
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── Animated beam: channels → AI core → outcomes ──────────────────────────
const INPUTS: [LucideIcon, string][] = [
  [MessageSquare, 'رسائل واتساب الزبائن'],
  [Mic, 'أوامر صوتية باللهجة العراقية'],
  [CalendarDays, 'حجوزات العيادات والمدارس'],
];
const OUTPUTS: [LucideIcon, string][] = [
  [Check, 'طلبات مؤكدة بالعنوان والسعر'],
  [FileText, 'كتب رسمية وجداول للطباعة'],
  [BarChart3, 'تقارير يومية للإدارة'],
];
// Right column (inputs, RTL start) flows into the hub, then out to the left column.
const PATHS = [
  'M 820 65 C 670 65, 650 160, 500 160',
  'M 820 160 L 500 160',
  'M 820 255 C 670 255, 650 160, 500 160',
  'M 500 160 C 350 160, 330 65, 180 65',
  'M 500 160 L 180 160',
  'M 500 160 C 350 160, 330 255, 180 255',
];

function Node({ icon: Icon, label }: { icon: LucideIcon; label: string }) {
  return <div className="bf-beam-node"><span className="bf-n-icon"><Icon aria-hidden="true" /></span>{label}</div>;
}

export function BeamFlow() {
  return (
    <section className="bf-sec" aria-labelledby="bf-beam-title">
      <div className="bf-container" data-reveal>
        <div className="bf-sec-head">
          <div className="bf-eyebrow">كيف تتحول الفوضى إلى نظام؟</div>
          <h2 id="bf-beam-title">كل قنواتك تصب في محرك ذكي واحد</h2>
        </div>
        <div className="bf-beam-arch">
          <svg className="bf-beam-svg" viewBox="0 0 1000 320" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="bfBeamGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#34d399" stopOpacity="0" />
                <stop offset="50%" stopColor="#34d399" />
                <stop offset="100%" stopColor="#22d3ee" />
              </linearGradient>
            </defs>
            {PATHS.map((d, i) => (
              <g key={d}>
                <path pathLength={100} className="bf-beam-bg" d={d} />
                <path pathLength={100} className="bf-beam-flow" style={{ animationDelay: `${i * 0.4}s` }} d={d} />
              </g>
            ))}
          </svg>

          <div className="bf-beam-col">{INPUTS.map(([icon, label]) => <Node key={label} icon={icon} label={label} />)}</div>
          <div className="bf-beam-hub">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#34d399" strokeWidth="1.8" aria-hidden="true">
              <path d="M12 2L2 7l10 5 10-5-10-5z" /><path d="M2 17l10 5 10-5" /><path d="M2 12l10 5 10-5" />
            </svg>
            <span>بغداد المستقبل<br />AI Core</span>
          </div>
          <div className="bf-beam-col">{OUTPUTS.map(([icon, label]) => <Node key={label} icon={icon} label={label} />)}</div>
        </div>
      </div>
    </section>
  );
}
