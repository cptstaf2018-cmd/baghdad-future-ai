import { useCallback, useState } from 'react';
import './site.css';
import Header from './Header';
import Hero from './Hero';
import Systems from './Systems';
import VideoModal, { type VideoRequest } from './VideoModal';
import { Academy, Faq, Footer, Founder, MobileBar, Onboarding, TrustBar } from './Sections';

export default function Site() {
  const [video, setVideo] = useState<VideoRequest | null>(null);
  const closeVideo = useCallback(() => setVideo(null), []);

  return (
    <div className="bf">
      <a className="bf-skip" href="#systems">تخطَّ إلى الأنظمة الجاهزة</a>
      <Header />
      <main id="top">
        <Hero onVideo={setVideo} />
        <TrustBar />
        <Systems onVideo={setVideo} />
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
