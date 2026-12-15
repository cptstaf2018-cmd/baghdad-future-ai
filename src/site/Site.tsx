import { useCallback, useEffect, useState } from 'react';
import './site.css';
import Background from './Background';
import Header from './Header';
import Hero from './Hero';
import { BeamFlow, Marquee, TrustStrip } from './Flow';
import Systems from './Systems';
import { Compare, Pricing } from './Value';
import VideoModal, { type VideoRequest } from './VideoModal';
import { Academy, Faq, Footer, Founder, MobileBar, Onboarding } from './Sections';

/** Marks <html> as the landing page so page-level CSS applies without relying on :has() (missing in older in-app browsers). */
function usePageClass() {
  useEffect(() => {
    document.documentElement.classList.add('bf-page');
    return () => document.documentElement.classList.remove('bf-page');
  }, []);
}

/** Fades sections in once as they enter the viewport. Content stays visible if IntersectionObserver is missing. */
function useReveal() {
  useEffect(() => {
    const items = document.querySelectorAll<HTMLElement>('[data-reveal]');
    if (!('IntersectionObserver' in window)) return;
    document.documentElement.classList.add('bf-reveal-on');
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });
    items.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);
}

export default function Site() {
  const [video, setVideo] = useState<VideoRequest | null>(null);
  const closeVideo = useCallback(() => setVideo(null), []);
  usePageClass();
  useReveal();

  return (
    <div className="bf">
      <a className="bf-skip" href="#systems">تخطَّ إلى الأنظمة الجاهزة</a>
      <Background />
      <Header />
      <main id="top">
        <Hero />
        <TrustStrip />
        <Marquee />
        <BeamFlow />
        <Systems onVideo={setVideo} />
        <Compare />
        <Pricing />
        <Onboarding />
        <Founder />
        <Academy />
        <Faq />
      </main>
      <Footer />
      <MobileBar />
      <VideoModal video={video} onClose={closeVideo} />
    </div>
  );
}
