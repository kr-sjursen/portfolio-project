import { Logo } from '@/components/Logo';
import { FaGithub } from 'react-icons/fa';
import { FaLinkedin } from 'react-icons/fa';
import { FaEnvelope } from 'react-icons/fa';
import { contact, portfolio } from '@/util/data';

const contactLinks = [
  {
    label: 'GitHub',
    link: contact.github,
    icon: FaGithub
  },
  {
    label: 'LinkedIn',
    link: contact.linkedin,
    icon: FaLinkedin
  },
  {
    label: 'Email',
    link: 'mailto:' + contact.email,
    icon: FaEnvelope
  }
];

// TODO: Add legal links if needed.
export function Footer() {
  return (
    <footer
      id='site-footer'
      className='
        relative w-full flex flex-col flex-wrap mx-auto px-12 py-10 gap-6 mt-6
        bg-portfolio-primary
        border-t border-portfolio-tertiary
        text-kv-white
      '
    >
      <div className='flex flex-col sm:flex-row justify-between gap-6'>
        <div className='flex flex-col gap-2 items-center sm:items-start'>
          <h2 className='text-lg! -mt-1'>Kristian Sjursen</h2>
          <Logo />
          <p>Web developer</p>
          <p>
            Bergen, Norway
          </p>
        </div>
        <ul className='
          flex flex-col gap-2 items-center sm:items-end
          border-t border-portfolio-tertiary pt-6 w-fit mx-auto
          sm:border-none sm:pt-0 sm:mx-0
        '>
          {contactLinks.map(link => (
            <li
              key={link.label}
              className='hover:underline hover:underline-offset-2 hover:decoration-portfolio-accent'
            >
              <a href={link.link} className='flex items-center gap-1'>
                {link.label}
                <link.icon
                  className='order-first'
                  aria-hidden='true'
                />
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className='
        flex flex-col sm:flex-row gap-4 text-center justify-between text-sm
        border-t border-portfolio-tertiary pt-8 font-mono
        w-fit sm:w-full mx-auto sm:mx-0
      '>
        <p className=''>© {portfolio.year} Kristian Sjursen</p>
        <a
          href={portfolio.repo}
          className='hover:underline hover:decoration-portfolio-accent'
        >
          <p>Version {portfolio.version}</p>
        </a>
        <a
          href={portfolio.issues}
          className='hover:underline hover:decoration-portfolio-accent'
        >
          Report Issue
        </a>
      </div>
    </footer>
  );
}
