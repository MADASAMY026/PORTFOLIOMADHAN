import { useEffect } from 'react';

/**
 * Observes elements with `.reveal` (including dynamically mounted or HMR-replaced nodes)
 * and adds `.is-visible` once in or above the viewport.
 */
export function useRevealObserver() {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) {
      document.querySelectorAll<HTMLElement>('.reveal').forEach((el) => {
        el.classList.add('is-visible');
      });
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.01, rootMargin: '0px 0px 40px 0px' }
    );

    const observed = new WeakSet<Element>();

    function scanAndObserve() {
      const elements = document.querySelectorAll<HTMLElement>('.reveal:not(.is-visible)');
      elements.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.98 && rect.bottom > 0) {
          el.classList.add('is-visible');
          return;
        }
        if (!observed.has(el)) {
          observed.add(el);
          observer.observe(el);
        }
      });
    }

    scanAndObserve();

    const mutationObserver = new MutationObserver(() => {
      scanAndObserve();
    });
    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
    });

    window.addEventListener('hashchange', scanAndObserve);

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
      window.removeEventListener('hashchange', scanAndObserve);
    };
  }, []);
}
