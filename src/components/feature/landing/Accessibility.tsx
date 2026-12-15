import { HeadingSubheading } from '@/components/layout/HeadingSubheading';

export function Accessibility() {
  /**
   * Notes:
   * - Add direct examples of accessible features.
   * - Is it rude to add examples of common inaccessible patterns that look cool?
   * - Rewrite the story and make sure that i don't imply that the use of screen readers in general is exhausting, just while using inaccessible sites.
   * - Consider answering what, why, who and so on.
   */
  // TODO: Refine this!
  return (
    <section
      id='accessibility'
      aria-labelledby='accessibility-title'
      className='
        flex flex-col sm:grid grid-flow-row grid-cols-[auto_1fr]
        gap-8 px-14 pt-16 pb-20 justify-between
        bg-surface
      '
    >
      <div
        className='
          block row-span-2 min-h-50 h-full w-2 mr-4
          bg-accent rounded-l-full
        '
        aria-hidden='true'
      />
      <div className='flex flex-col gap-2 col-span-1 pt-1'>
        <HeadingSubheading
          title={
            <>
              <span>Keep it simple.</span>
              <span>Make it accessible.</span>
            </>
          }
          subtitle='Accessibility'
          number={2}
          id='accessibility-title'
        />
        <div className='flex flex-col gap-4 max-w-prose'>
          <p>
            Accessibility has been a recurring theme throughout my life. Through
            personal experiences and the experiences of people around me,
            I&apos;ve seen how seemingly ordinary enviroments can create
            unnecessary barriers to participation.
          </p>
          <p>
            During my studies in Digital Culture, a guest lecture featuring a
            screen-reader demonstration made me more aware of how these barriers
            translate into digital spaces- It encouraged me to think more
            critically about the websites i build, not only in terms of how they
            look, but also how they are experienced by different users.
          </p>
          <p>
            Today, accessibility is a central part of my approach to web
            development. I enjoy identifying barriers, understanding why they
            exist, and finding practical ways to remove them.
          </p>
          <p>
            Accessible design often improves usability for everyone, but I
            don&apos;t believe that it needs to benefit everyone to be worthwhile.
            Improving someone&apos;s ability to participate is a meaningful
            achievement in itself.
          </p>
        </div>
      </div>

      <section
        id='accessibility-simple'
        aria-labelledby='accessibility-simple-title'
        className='col-span-1 pb-1'
      >
        <h3 id='accessibility-simple-title' className='text-2xl'>
          Accessibility and simplicity
        </h3>
        <div className='flex flex-col gap-4 max-w-prose'>
          <p>
            One of my favourite parts of development is what I&apos;ve come to
            call &quot;squashing divs&quot; - revisiting existing code,
            questioning unnecessary complexity, and finding simpler, more
            meaningful structures.
          </p>
          <p>
            I believe good development isn&apos;t always about adding something
            new. Sometimes, the most rewarding improvements come from removing
            unnecessary code, choosing more appropriate HTML elements, or making
            an existing interface easier to navigate.
          </p>
          <p>
            To me, a successful website isn&apos;t just one that looks good. It
            should also be understandable, maintainable, and accessible to the
            people who use it.
          </p>
        </div>
      </section>
    </section>
  )
}
