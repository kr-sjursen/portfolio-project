'use client';

import { useEffect, useState } from 'react';
import { LuArrowUp } from 'react-icons/lu';

export function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);
  const [bottom, setBottom] = useState(24);

  useEffect(() => {
    const footer = document.getElementById('site-footer');

    if (!footer) {
      console.error('ScrollToTop: site footer not found');
      return;
    }

    const updatePosition = () => {
      setIsVisible(window.scrollY > 100);
      setBottom(
        Math.max(24, window.innerHeight - footer.getBoundingClientRect().top + 24)
      );
    };

    updatePosition();
    window.addEventListener('scroll', updatePosition, { passive: true });
    window.addEventListener('resize', updatePosition);

    return () => {
      window.removeEventListener('scroll', updatePosition);
      window.removeEventListener('resize', updatePosition);
    };
  }, []);

  function scrollToTop() {
    const homeLink = document.querySelector<HTMLAnchorElement>(
      'header a[href="/"]'
    );
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? 'instant' : 'smooth',
    });
    homeLink?.focus({ preventScroll: true });
  }

  return (
    <div
      className={`
        fixed right-6 z-99 sm:right-4
        transition-[opacity,transform] duration-200 motion-reduce:transition-none
        ${
          isVisible
            ? 'translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-2 opacity-0'
        }
      `}
      style={{ bottom: `${bottom}px` }}
      aria-hidden={!isVisible}
      inert={!isVisible}
    >
      <button
        type='button'
        tabIndex={isVisible ? 0 : -1}
        onClick={scrollToTop}
        aria-label='Scroll to top'
        className='
          group flex h-14 w-14 items-center justify-center rounded-full bg-accent
          text-base hover:bg-accent-light focus:bg-accent-light
          focus:outline-2 focus:-outline-offset-2 focus:outline-accent-light
          motion-safe:transition-transform motion-safe:duration-300
          motion-safe:ease-in-out motion-safe:hover:scale-110 sm:h-18 sm:w-18
        '
      >
        <LuArrowUp
          className='h-8 w-8 motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-in-out motion-safe:group-hover:scale-125'
          aria-hidden='true'
        />
      </button>
    </div>
  );
}
