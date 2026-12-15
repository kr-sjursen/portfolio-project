'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { LuMenu, LuX } from 'react-icons/lu';
import { Logo } from '@/components/Logo';
import { SkipLink } from '@/components/navigation/SkipLink';
// import { ThemeSelect } from '@/components/navigation/ThemeSelect';

const links = [
  {
    href: '#about',
    label: 'About',
  },
  {
    href: '#accessibility',
    label: 'Accessibility',
  },
  {
    href: '#projects',
    label: 'Projects',
  },
  {
    href: '#contact',
    label: 'Contact',
  }
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const navigationRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    const closeOnOutsideInteraction = (event: MouseEvent | FocusEvent) => {
      const target = event.target;

      if (!(target instanceof Node)) return;

      if (
        menuButtonRef.current?.contains(target) ||
        navigationRef.current?.contains(target)
      ) {
        return;
      }

      setMenuOpen(false);
    };

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    document.addEventListener('keydown', closeOnEscape);
    document.addEventListener('click', closeOnOutsideInteraction);
    document.addEventListener('focusin', closeOnOutsideInteraction);

    return () => {
      document.removeEventListener('keydown', closeOnEscape);
      document.removeEventListener('click', closeOnOutsideInteraction);
      document.removeEventListener('focusin', closeOnOutsideInteraction);
    };
  }, [menuOpen]);

  return (
    <header className='
      flex flex-row w-full top-0 px-8 sm:pr-8 bg-base border-b border-muted
      shadow-sm
      text-kv-white text-lg sticky z-98
    '>
      <SkipLink />
      <nav className='
        flex grow flex-wrap items-center px-6 py-2 gap-2 my-1
        sm:my-3 sm:flex-nowrap
      '>
        <div className='group flex flex-row gap-2 *:rounded-xs *:focus:outline-1 *:focus:outline-offset-3 *:focus:outline-portfolio-accent'>
          <Link
            href='/'
            onClick={() => setMenuOpen(false)}
            className='group flex flex-row-reverse gap-2 *:rounded-xs *:focus:outline-1 *:focus:outline-offset-3 *:focus:outline-portfolio-accent hover:underline hover:underline-offset-3 hover:decoration-portfolio-accent'
          >
            My Portfolio
            <Logo
              className='group-hover:text-portfolio-accent!'
              hasLink={false}
            />
          </Link>
        </div>

        <button
          type='button'
          ref={menuButtonRef}
          title={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={menuOpen}
          aria-controls='primary-navigation'
          onClick={() => setMenuOpen((open) => !open)}
          className='ml-auto flex h-11 w-11 items-center justify-center sm:hidden hover:text-portfolio-accent rounded-xs focus:outline-1 focus:outline-offset-3 focus:outline-portfolio-accent'
        >
          {menuOpen
            ? <LuX
              className='h-6 w-6'
              aria-hidden='true'
            />
            : <LuMenu
              className='h-6 w-6'
              aria-hidden='true'
            />
          }
        </button>

        <ul
          ref={navigationRef}
          id='primary-navigation'
          className={`
            absolute left-0 top-full w-full flex-col gap-0 justify-end text-center
            bg-base
            border-y border-portfolio-tertiary sm:border-none
            sm:static sm:flex sm:w-auto sm:grow sm:flex-row sm:gap-6
            ${menuOpen ? 'flex' : 'hidden'}
          `}
        >
          {links.map(({ href, label }) => (
            <li
              key={href}
              className={`
                group px-4 py-2
                not-first:border-t border-portfolio-tertiary
                hover:bg-portfolio-tertiary sm:hover:bg-transparent
                sm:border-none sm:p-0 *:rounded-xs *:focus:outline-1 *:focus:outline-offset-3 *:focus:outline-portfolio-accent
                ${href === '/' ? 'sm:grow' : ''}
              `}
            >
              <Link
                href={href}
                className='group-hover:underline group-hover:underline-offset-3 group-hover:decoration-portfolio-accent py-1 px-2'
                aria-label={`Go to ${label} section`}
                onClick={(event) => {
                  if (
                    event.defaultPrevented ||
                    event.button !== 0 ||
                    event.metaKey || event.ctrlKey || event.shiftKey || event.altKey
                  ) return;

                  setMenuOpen(false);

                  if (window.location.hash === href) {
                    const target = document.getElementById(href.slice(1));
                    if (target) {
                      event.preventDefault();
                      target.scrollIntoView();
                    }
                  }
                }}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
