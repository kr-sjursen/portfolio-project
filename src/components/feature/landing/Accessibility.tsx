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
      className='
        flex flex-col gap-4 max-w-300
        mx-auto mb-8 px-8 pt-6 pb-8
      '
      aria-labelledby='accessibility-title'
    >
      <div className='flex flex-col gap-2'>
        <h2 // Why
          id='accessibility-title'
          className='text-3xl text-center'
        >
          Why accessibility?
        </h2>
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
        <p>It&apos;s a responsibility I take seriously in all my projects.</p>
      </div>

      <section
        id='accessibility-simple'
        aria-labelledby='accessibility-simple-title'
      >
        <h3
          id='accessibility-simple-title'
          className='text-2xl'
        >
          Keep it simple. Make it accessible
        </h3>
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
      </section>

      <section
        id='accessibility-improved'
        aria-labelledby='accessibility-improved-title'
      >
        <h3 // How
          id='accessibility-improved-title'
          className='text-2xl'
        >
          Accessibility can always be improved
        </h3>
        <p>There is always room to make things better. Even small improvements matter.</p>
        <p>It takes constant attention. It&apos;s a continuous effort, and it&apos;s never done.</p>
        <p>It is so easy to overlook, even unintentionally. That is why it has to be easy to report issues and give feedback.</p>
      </section>

      <section
        id='accessibility-benefit'
        aria-labelledby='accessibility-benefit-title'
      >
        <h3 // Who
          id='accessibility-benefit-title'
          className='text-2xl'
        >
          We all benefit from accessible web experiences
        </h3>
        <p>Accessible sites help everyone navigate better.</p>
        <p>It helps with usability too.</p>
        <p>It benefits everyone, but it shouldn&apos;t have to be that way for it to be important. If i can improve the experience for even just one person, it&apos;s worth it.</p>
      </section>
    </section>
  )
}
