import { OPTIMIZED } from '@/data/content';

/** Screenshot with AVIF/WebP sources when an optimized variant exists in /images/opt. */
export default function Shot({ src, alt, sizes, eager = false, className }: { src: string; alt: string; sizes: string; eager?: boolean; className?: string }) {
  const base = src.replace(/^\/images\//, '').replace(/\.(png|jpe?g)$/i, '');
  const loading = eager ? 'eager' : 'lazy';
  if (!OPTIMIZED.has(src)) return <img src={src} alt={alt} loading={loading} decoding="async" className={className} />;
  const set = (ext: string) => `/images/opt/${base}-640.${ext} 640w, /images/opt/${base}-1280.${ext} 1280w`;
  return (
    <picture>
      <source type="image/avif" srcSet={set('avif')} sizes={sizes} />
      <source type="image/webp" srcSet={set('webp')} sizes={sizes} />
      <img src={src} alt={alt} loading={loading} decoding="async" width={1280} height={900} className={className} />
    </picture>
  );
}
