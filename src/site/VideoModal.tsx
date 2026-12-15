import { useEffect, useRef } from 'react';
import { waLink } from '@/data/landingData';
import { CloseIcon, WhatsAppIcon } from './icons';

export type VideoRequest = { title: string; url: string; waMessage: string };

/** Turns a YouTube watch / youtu.be / shorts / embed link into an embed URL; null if not YouTube. */
function youTubeEmbed(url: string): string | null {
  const m = url.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/)|youtu\.be\/)([\w-]{11})/);
  return m ? `https://www.youtube-nocookie.com/embed/${m[1]}?autoplay=1&rel=0&playsinline=1` : null;
}

export default function VideoModal({ video, onClose }: { video: VideoRequest | null; onClose: () => void }) {
  const closeBtn = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!video) return;
    const previous = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtn.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { onClose(); return; }
      if (e.key !== 'Tab' || !dialog.current) return;
      // Keep keyboard focus inside the dialog.
      const items = dialog.current.querySelectorAll<HTMLElement>('button, a[href], iframe, video');
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = overflow;
      previous?.focus();
    };
  }, [video, onClose]);

  if (!video) return null;
  const embed = video.url ? youTubeEmbed(video.url) : null;

  return (
    <div className="bf-modal" onMouseDown={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="bf-modal-box" role="dialog" aria-modal="true" aria-labelledby="bf-modal-title" ref={dialog}>
        <div className="bf-modal-head">
          <h2 id="bf-modal-title">{video.title}</h2>
          <button ref={closeBtn} type="button" className="bf-icon-btn" onClick={onClose} aria-label="إغلاق">
            <CloseIcon />
          </button>
        </div>
        <div className="bf-modal-media">
          {embed ? (
            <iframe
              src={embed}
              title={video.title}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
            />
          ) : video.url ? (
            <video src={video.url} controls autoPlay playsInline preload="metadata" />
          ) : (
            <div className="bf-modal-empty">
              <p>فيديو العرض قيد التجهيز.</p>
              <p className="bf-muted">لا تنتظر الفيديو، شوف النظام يشتغل مباشرة على واتساب.</p>
            </div>
          )}
        </div>
        <a className="bf-btn bf-btn-emerald bf-btn-block" href={waLink(video.waMessage)} target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon />اطلب تجربة مباشرة على واتساب
        </a>
      </div>
    </div>
  );
}
