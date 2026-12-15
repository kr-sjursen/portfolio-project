import Link from 'next/link';

export function SkipLink() {
  return (
    <Link
      href='#main'
      className='absolute left-0 top-0 bg-accent py-2 px-4 z-99 transform -translate-y-full focus:translate-y-0 transition focus:bg-accent-light focus:text-kv-black'
    >
      Skip to content
    </Link>
  );
}
