'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/** The page-top entrance animations in globals.css that play when a page opens. */
const ENTRANCES = ['fade-up', 'rise-in'];

/**
 * Replays the page-top entrance animations (`fade-up`, `rise-in`) whenever their element comes back on screen
 * after leaving it completely, so scrolling back up to a hero plays its entrance again, like every other scroll
 * animation on the site. Renders nothing; does nothing for visitors who turn off animations.
 */
export function ReplayEntrances() {
  const pathname = usePathname();
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const left = new WeakSet<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const element = entry.target;
        if (!entry.isIntersecting) {
          left.add(element);
          continue;
        }
        if (!left.has(element)) continue;
        left.delete(element);
        for (const animation of element.getAnimations()) {
          if (animation instanceof CSSAnimation && ENTRANCES.includes(animation.animationName)) {
            animation.cancel();
            animation.play();
          }
        }
      }
    });
    document.querySelectorAll(ENTRANCES.map((name) => `.${name}`).join(',')).forEach((element) => {
      observer.observe(element);
    });
    return () => observer.disconnect();
  }, [pathname]);
  return null;
}
