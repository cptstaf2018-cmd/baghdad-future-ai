import { useEffect } from 'react';
import './site.css';
import { LangProvider, useLang } from './i18n';
import Nav from './Nav';
import Hero from './Hero';
import Products from './Products';
import Finder from './Finder';
import Services from './Services';
import Work from './Work';
import About from './About';
import Academy from './Academy';
import { Contact, Footer } from './Contact';

/** Marks <html> as the landing page so page-level CSS applies without :has(). */
function usePageClass() {
  useEffect(() => {
    const h = document.documentElement;
    h.classList.add('bf-page');
    return () => h.classList.remove('bf-page');
  }, []);
}

/** Fades blocks in once as they enter. Without IntersectionObserver (or with reduced motion) content is simply visible. */
function useReveal() {
  useEffect(() => {
    const h = document.documentElement;
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    h.classList.add('bf-reveal-on');
    const io = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }),
      { rootMargin: '0px 0px -8% 0px' },
    );
    const watch = () => document.querySelectorAll('[data-reveal]:not(.is-in)').forEach(el => io.observe(el));
    watch();
    const mo = new MutationObserver(watch);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => { io.disconnect(); mo.disconnect(); h.classList.remove('bf-reveal-on'); };
  }, []);
}

function Page() {
  const { t } = useLang();
  usePageClass();
  useReveal();
  return (
    <>
      <a className="bf-skip" href="#main">{t({ ar: 'انتقل إلى المحتوى', en: 'Skip to content' })}</a>
      <Nav />
      <main id="main">
        <Hero />
        <Products />
        <Finder />
        <Services />
        <Work />
        <About />
        <Academy />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default function Site() {
  return <LangProvider><Page /></LangProvider>;
}
