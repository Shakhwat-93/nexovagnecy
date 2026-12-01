'use client';

import { useEffect, useRef } from 'react';
import { useReducedMotion } from '@/lib/motion/useReducedMotion';

interface ViewportVideoProps {
  src: string;
  poster?: string;
  alt?: string;
  className?: string;
  eager?: boolean;
}

/**
 * High-performance looping motion video component.
 * Automatically plays when in viewport and pauses when off-screen so multiple
 * motion scenes across the page stay silky-smooth at 60-120fps.
 */
export default function ViewportVideo({
  src,
  poster,
  alt = 'Nexova Hub motion scene',
  className = '',
  eager = false,
}: ViewportVideoProps) {
  const reducedMotion = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || reducedMotion) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            vid.play().catch(() => {});
          } else {
            vid.pause();
          }
        });
      },
      { rootMargin: '120px 0px', threshold: 0.05 }
    );

    io.observe(vid);
    return () => io.disconnect();
  }, [reducedMotion]);

  if (reducedMotion && poster) {
    return (
      /* eslint-disable-next-line @next/next/no-img-element */
      <img src={poster} alt={alt} className={className} loading={eager ? 'eager' : 'lazy'} />
    );
  }

  return (
    <video
      ref={videoRef}
      src={src}
      poster={poster}
      autoPlay={eager}
      loop
      muted
      playsInline
      preload={eager ? 'auto' : 'metadata'}
      aria-label={alt}
      className={className}
    />
  );
}
