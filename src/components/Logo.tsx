import Link from 'next/link';
import { BsArchiveFill } from 'react-icons/bs';

interface LogoProps {
  className?: string;
  hasLink?: boolean;
}

// TODO: Swap icon for actual logo
export function Logo({ className, hasLink = true }: LogoProps) {
  const logo = (
    <BsArchiveFill
      className='h-6 w-6 group-hover:text-accent-light'
      aria-label='Logo'
    />
  )
  if (!hasLink) return logo;
  return (
    <Link
      href='/'
      className={`
        group flex items-center hover:text-accent-light
        ${className}
      `}
    >
      {logo}
    </Link>
  )
}
