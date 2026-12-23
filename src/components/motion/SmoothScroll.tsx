'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

/**
 * Inertia ("smooth") scrolling for the whole site. Honours prefers-reduced-motion,
 * animates in-page anchor links, and resets to the top on route change.
 */
export function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.09,
      // Lenis already honours the page's scroll-padding-top / scroll-margin-top, so no extra offset here.
      anchors: true,
      stopInertiaOnNavigate: true,
      // A scroll area in the page (the FAQ's question list and answer board) scrolls while it can, then the page
      // takes over. Never mark one data-lenis-prevent: that also stops the page at the area's end (Lenis gives it
      // overscroll-behavior: contain), so the page could not be scrolled past the FAQ (fixed 23 Dec 2026).
      allowNestedScroll: true,
      // Windows over the page (dialogs, the mobile menu, the chat panel) scroll on their own and keep the page still.
      prevent: (node) => node.closest('dialog, #mobile-menu, [data-lenis-prevent]') !== null,
    });
    // Smooth jumps to a section (a "#section" link, the audience switch):
    // - Long sections the browser only draws once they near the screen (`.cv-auto`) hold an estimated height until
    //   then, so the target section can move while the page glides past them. Whenever the page's height changes
    //   during the jump, it re-aims at the section's new place. A scroll by the visitor ends the jump (Lenis then
    //   clears its userData), and with it the re-aiming.
    // - The target is a whole pixel: Lenis never finishes a glide to exactly half a pixel.
    const scrollTo = lenis.scrollTo.bind(lenis);
    const placeOf = (element: HTMLElement) => {
      const padding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
      const margin = parseFloat(getComputedStyle(element).scrollMarginTop) || 0;
      return Math.round(element.getBoundingClientRect().top + lenis.animatedScroll - padding - margin);
    };
    lenis.scrollTo = (...[target, options = {}]: Parameters<Lenis['scrollTo']>) => {
      const element =
        typeof target === 'string' && target.length > 1 && target.startsWith('#')
          ? document.getElementById(target.slice(1))
          : target instanceof HTMLElement
            ? target
            : null;
      if (!element || options.immediate) return scrollTo(target, options);
      const jump = { jumpTo: element };
      let place = placeOf(element);
      const follow = new ResizeObserver(() => {
        if (lenis.userData !== jump) return stop();
        const next = placeOf(element);
        if (Math.abs(next - place) < 1) return;
        place = next;
        scrollTo(place, { ...options, userData: jump, onComplete: done });
      });
      const stop = () => {
        follow.disconnect();
        clearTimeout(timer);
      };
      const done = (instance: Lenis) => {
        stop();
        options.onComplete?.(instance);
      };
      const timer = setTimeout(stop, 6000);
      follow.observe(document.body);
      return scrollTo(place, { ...options, userData: jump, onComplete: done });
    };
    window.lenis = lenis as unknown as Window['lenis'];
    return () => {
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    if (!window.location.hash)
      (window.lenis as unknown as Lenis | undefined)?.scrollTo(0, { immediate: true });
  }, [pathname]);

  return null;
}
