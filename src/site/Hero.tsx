import { HERO_VIDEO_URL, WA_MESSAGES, wakeelDemoLink } from '@/data/landingData';
import { PlayIcon, WhatsAppIcon } from './icons';
import type { VideoRequest } from './VideoModal';

const CHAT = [
  { from: 'in', text: 'هلو، شكد التوصيل للكرادة؟', time: '11:42 م' },
  { from: 'out', text: 'هلا بيك! التوصيل للكرادة 5,000 دينار، ويوصلك باچر الصبح ✅', time: '11:42 م' },
  { from: 'in', text: 'زين، أريد قطعتين من الأسود', time: '11:43 م' },
  { from: 'out', text: 'تم تسجيل طلبك 👌 بس دزلي اسمك ورقم أقرب نقطة دالة.', time: '11:43 م' },
] as const;

export default function Hero({ onVideo }: { onVideo: (v: VideoRequest) => void }) {
  return (
    <section className="bf-hero" aria-labelledby="bf-hero-title">
      <div className="bf-wrap bf-hero-grid">
        <div className="bf-hero-copy">
          <span className="bf-pill">مصمم للسوق العراقي • يعمل باللهجة العراقية والدينار</span>
          <h1 id="bf-hero-title">
            نضاعف مبيعاتك ونرتب شغلك بذكاء اصطناعي <em>يفهم لهجتك</em>
          </h1>
          <p className="bf-lead">
            الزبون العراقي يكتب «شكد التوصيل؟» و«بعدكم فاتحين؟». أنظمتنا ترد عليه فوراً، تسجل الطلبات، وتدير مكتبك
            أو عيادتك أو مدرستك 24 ساعة حتى وأنت نايم — بدون تعقيد برمجي.
          </p>
          <div className="bf-hero-acts">
            <a className="bf-btn bf-btn-wa bf-btn-lg" href={wakeelDemoLink()} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon />جرّب وكيل هسه على واتساب
            </a>
            <a className="bf-btn bf-btn-ghost bf-btn-lg" href="#systems">شاهد الأنظمة الجاهزة ↓</a>
          </div>
          <ul className="bf-hero-points">
            <li>تجربة 3 أيام مجاناً</li>
            <li>نجهزه لك خلال 24 ساعة</li>
            <li>دفع بالدينار</li>
          </ul>
        </div>

        <div className="bf-phone" aria-label="مثال محادثة بين زبون ووكيل على واتساب">
          <div className="bf-phone-top">
            <span className="bf-avatar" aria-hidden="true">و</span>
            <div>
              <strong>وكيل — متجرك</strong>
              <small>متصل الآن • يرد خلال ثواني</small>
            </div>
          </div>
          <div className="bf-chat">
            {CHAT.map((m, i) => (
              <div key={i} className={`bf-msg bf-msg-${m.from}`} style={{ animationDelay: `${0.25 + i * 0.55}s` }}>
                <span className="bf-msg-who">{m.from === 'in' ? 'الزبون' : 'وكيل'}</span>
                {m.text}
                <time>{m.time}</time>
              </div>
            ))}
          </div>
          <button
            type="button"
            className="bf-demo-btn"
            onClick={() => onVideo({ title: 'وكيل — عرض حي خلال 30 ثانية', url: HERO_VIDEO_URL, waMessage: WA_MESSAGES.wakeelDemo })}
          >
            <span className="bf-play"><PlayIcon /></span>
            شاهد العرض الحي (30 ثانية)
          </button>
        </div>
      </div>
    </section>
  );
}
