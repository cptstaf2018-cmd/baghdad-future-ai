import { ACADEMY } from '@/data/content';
import { useLang } from './i18n';
import { ArrowIcon } from './icons';

export default function Academy() {
  const { t } = useLang();
  return (
    <section className="bf-sec bf-academy" id="academy" data-section aria-labelledby="bf-academy-title">
      <div className="bf-wrap bf-academy-grid">
        <div data-reveal>
          <p className="bf-eyebrow">{t({ ar: 'أكاديمية بغداد المستقبل', en: 'Baghdad Future AI Academy' })}</p>
          <h2 id="bf-academy-title">
            <span className="bf-line">{t({ ar: 'نشارك المعرفة.', en: 'We share knowledge.' })}</span>
            <span className="bf-line bf-amber">{t({ ar: 'ونبني الجيل القادم.', en: 'And build the next generation.' })}</span>
          </h2>
          <p className="bf-lead">
            {t({
              ar: 'دورة مجانية أونلاين عبر Google Meet تأخذك من أساسيات الذكاء الاصطناعي إلى بناء مشروعك الأول، في ست محاضرات عملية.',
              en: 'A free online course on Google Meet that takes you from AI basics to building your first project, in six practical lectures.',
            })}
          </p>
          <ul className="bf-tags">
            <li>{t({ ar: 'مجانية', en: 'Free' })}</li>
            <li>{t({ ar: '6 محاضرات', en: '6 lectures' })}</li>
            <li>{t({ ar: 'أونلاين — Google Meet', en: 'Online — Google Meet' })}</li>
            <li>{t({ ar: `${ACADEMY.seats} مقعداً للدفعة الأولى`, en: `${ACADEMY.seats} seats in the first cohort` })}</li>
          </ul>
          <div className="bf-ctas">
            <a className="bf-btn bf-btn-amber" href={ACADEMY.registerUrl} target="_blank" rel="noopener">{t({ ar: 'سجّل في الدورة', en: 'Register for the course' })}<ArrowIcon /></a>
            <a className="bf-btn bf-btn-line" href={ACADEMY.url} target="_blank" rel="noopener">{t({ ar: 'موقع الأكاديمية', en: 'Academy website' })}</a>
          </div>
        </div>
        <ol className="bf-syllabus" data-reveal aria-label={t({ ar: 'المنهج', en: 'Curriculum' })}>
          {ACADEMY.lectures.map((l, i) => (
            <li key={l.en}><span>{String(i + 1).padStart(2, '0')}</span>{t(l)}</li>
          ))}
          <li className="bf-syllabus-more"><a href={ACADEMY.curriculumUrl} target="_blank" rel="noopener">{t({ ar: 'تفاصيل المنهج الكاملة', en: 'Full curriculum details' })}<ArrowIcon /></a></li>
        </ol>
      </div>
    </section>
  );
}
