import { LinkButton } from '@/components/buttons/LinkButtons';
import { contact } from '@/util/data';

export function Hero() {
  /**
   * Notes:
   * - Have an image or illustration of either myself or something representative of me.
   * - Include one prominent contact or "let's talk" link in hero
   * - Who am i? 30-50 words. what i do, what i specialize in, and a brief intro.
   */
  return (
  <section
    id='hero'
    className='
      flex flex-col sm:flex-row gap-10 mx-8 mt-24 px-6 pt-16 pb-42 justify-between
      border-b border-muted
    '
    aria-labelledby='hero-title'
  >
    <div className='flex flex-col gap-4'>
      <h1 id='hero-title' className='text-7xl my-2'>
        Hello, I&apos;m <span className='block'>Kristian Sjursen.</span>
      </h1>
      <div className='
        flex flex-col sm:flex-row gap-2 order-first text-lg hover:cursor-default
        text-portfolio-accent *:hover:text-portfolio-accent-light
        *:not-aria-hidden:hover:underline *:hover:decoration-portfolio-accent
        *:hover:underline-offset-2 font-mono
      '>
        <span>Web developer</span>
        <span className='hidden sm:inline' aria-hidden='true'>·</span>
        <span>Accessibility-focused</span>
      </div>
      <p className='max-w-prose'>
        I enjoy building accessible, responsive web experiences and finding
        simpler solutions to complex problems. With a background in Digital
        Culture and a creative approach to programming, I care as much about how
        websites work as who can use them.
      </p>
      <p className='text-sm text-kv-white/70 order-last'>
        Based in {contact.location}
      </p>
      <div className='flex flex-col sm:flex-row gap-4'>
        <LinkButton
          Path='#projects'
          Text='View my projects' 
          className='focus:outline-portfolio-secondary'
        />
        <LinkButton // TODO: Have look like a normal link.
          Path='#contact'
          Text='Contact me'
          className='bg-portfolio-primary! hover:bg-portfolio-secondary! text-kv-white! border-portfolio-tertiary! hover:border-portfolio-accent!'
        />
      </div>
    </div>
    <div
      id='hero-img'
      className='w-[40%] min-h-full bg-accent rounded-lg'
    />
  </section>
  )
}
