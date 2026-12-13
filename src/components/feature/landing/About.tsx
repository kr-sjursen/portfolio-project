import { Education } from '@/components/feature/about/Education';
import { Skills } from '@/components/feature/about/Skills';

export function About() {
  /**
   * Notes:
   * - Add a section on what roles i am looking for.
   * - Add a section that can display my Github activity.
   *   - Maybe with a streak count?
   *   - Have it link to my Github profile.
   * - Consider adding hobbies or interests.
   * - Maybe add a photo.
   * - Consider a timeline of experience.
   * - Consider a tech-tree showing how different skills connect.
   * - Prefer concrete examples of how i use skills over a long list of technologies.
   * - Maybe something about what i like about web development.
   *   - What is my favourite thing to build?
   *   - What is something i want to learn next?
   *   - What do i want to create next?
   * - Add a concise intro: who i am, what i build, and what i am looking for.
   * - Consider adding a Leetcode link?
   * - Mention my hobbies and/or interests
   * - How did i get here? 150-250 words. Background,education, experience, interests and career direction.
   * - Consider adding something about who i am outside of work
   */
  // TODO: Refine this!
  return (
    <section
      id='about'
      aria-labelledby='about-title'
      className='
        grid grid-flow-row grid-cols-3
        gap-x-6 gap-y-8 mx-8 px-6 pt-16 pb-20
      '
    >
      <div className='
        flex flex-col gap-4 w-full
        row-span-2
      '>
        <h2
          id='about-title'
          className='
            flex flex-col
            text-5xl
          '
        >
          <span>Curiosity.</span>
          <span>Creativity.</span>
          <span>Code.</span>
        </h2>
        <p className='
          order-first text-md font-mono text-lg
          text-portfolio-accent *:hover:text-portfolio-accent-light
        '>
          <span aria-hidden='true'>01 / </span>About
        </p>
      </div>
      <div
        // TODO: Add something visual here to break text
        className='
          col-span-2 w-full
          flex flex-col gap-4
        '
      >
        <p>
          I enjoy figuring out how things work, and the internet has always been
          an endless source of new things to learn about. The web has always
          fascinated me, and as a kid that led to me downloading websites to see
          if i could figure out how they were built, with mixed success at best.
        </p>
        <p>
          While studying Digital Culture at the University of Bergen, I started to
          learn more about coding and web development, which opened my eyes to
          just how versatile the digital medium could be. In a way it felt magical.
        </p>
        <p>
          Today, my primary focus is front-end development and web accessibility.
          I particularly enjoy simplifying existing code, building reusable
          components, and finding ways to make websites easier to use and
          maintain.
        </p>
        <p>
          I&apos;m continually expanding my technical knowledge, with the
          long-term goal of becoming a well-rounded developer with a strong
          understanding of accessibility.
        </p>
      </div>
      <div className='
        col-span-2 row-span-1
        flex flex-col
      '>
        <Education />
      </div>
      <div className='col-span-3'>
        <Skills />
      </div>
    </section>
  )
}
