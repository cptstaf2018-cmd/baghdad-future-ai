import { LINKS, PRODUCTS } from '@/data/content';
import { useLang } from './i18n';
import { ArrowIcon } from './icons';

/** Eight-point star lattice: an original geometric motif drawn from Baghdadi mashrabiya and tile work. */
function Lattice() {
  const cells = [];
  for (let y = 0; y < 5; y++) for (let x = 0; x < 5; x++) cells.push([x * 80 + 40, y * 80 + 40, (x + y) % 4 === 0 || (x === 2 && y === 2) ? 1 : 0]);
  return (
    <svg className="bf-lattice" viewBox="0 0 400 400" aria-hidden="true">
      <defs>
        <g id="bf-star">
          <rect x="-26" y="-26" width="52" height="52" />
          <rect x="-26" y="-26" width="52" height="52" transform="rotate(45)" />
          <circle r="9" />
        </g>
      </defs>
      {cells.map(([cx, cy, lit], i) => <use key={i} href="#bf-star" x={cx} y={cy} className={lit ? 'is-lit' : undefined} />)}
    </svg>
  );
}

export default function About() {
  const { t } = useLang();
  const facts = [
    { n: '2023', l: { ar: 'سنة التأسيس في بغداد', en: 'Founded in Baghdad' } },
    { n: String(PRODUCTS.length), l: { ar: 'منتجات منشورة ومتاحة للتجربة', en: 'Published products you can try' } },
    { n: t({ ar: 'بغداد • أربيل', en: 'Baghdad • Erbil' }), l: { ar: 'مقر وفرع في العراق', en: 'Office and branch in Iraq' } },
  ];
  return (
    <section className="bf-sec bf-about" id="about" data-section aria-labelledby="bf-about-title">
      <div className="bf-wrap bf-about-grid">
        <div className="bf-about-copy" data-reveal>
          <p className="bf-eyebrow">{t({ ar: 'من نحن', en: 'About us' })}</p>
          <h2 id="bf-about-title">
            <span className="bf-line">{t({ ar: 'بدأنا من بغداد.', en: 'We started in Baghdad.' })}</span>
            <span className="bf-line bf-dim">{t({ ar: 'وطموحنا يتجاوز الحدود.', en: 'Our ambition goes beyond borders.' })}</span>
          </h2>
          <p className="bf-lead">
            {t({
              ar: 'بغداد المستقبل شركة تقنية عراقية تأسست عام 2023. نصمم ونبني أنظمة ذكاء اصطناعي ومنصات رقمية بلغة عملائنا ولهجتهم، ونخدم الشركات في العراق والخليج.',
              en: 'Baghdad Future AI is an Iraqi technology company founded in 2023. We design and build AI systems and digital platforms in our customers’ own language and dialect, serving businesses in Iraq and the Gulf.',
            })}
          </p>
          <p>
            {t({
              ar: 'نؤمن أن التقنية الجيدة تُقاس بما توفّره من وقت وجهد على صاحب العمل، لذلك نبدأ من المشكلة الحقيقية ثم نبني الحل ونبقى معك بعد الإطلاق.',
              en: 'We believe good technology is measured by the time and effort it saves a business owner, so we start from the real problem, build the solution, and stay with you after launch.',
            })}
          </p>
          <p className="bf-founder">
            {t({ ar: 'المؤسس: ', en: 'Founder: ' })}
            <a href={LINKS.founderFacebook} target="_blank" rel="noopener">{t({ ar: 'كابتن سعد', en: 'Captain Saad' })}<ArrowIcon /></a>
          </p>
        </div>
        <div className="bf-about-side" data-reveal>
          <Lattice />
          <dl className="bf-facts">
            {facts.map(f => (
              <div key={f.l.en}><dt>{f.n}</dt><dd>{t(f.l)}</dd></div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
