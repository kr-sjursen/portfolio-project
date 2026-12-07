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
      className='
        flex flex-col gap-2 max-w-300
        mx-auto mb-8 px-8 py-6
      '
      aria-labelledby='about-title'
    >

      <h2
        id='about-title'
        className='text-3xl text-center'
      >
        About Me
      </h2>
      <p>
        I&apos;ve always been curious about how things work. As a child, that
        meant taking apart electronic devices to see how they worked. I would
        spend hours listening to my parents as they experimented with their own
        websites, trying to program in features such as falling snow or
        reflective effects. Today it means building, exploring, and improving
        digital experiences of my own.
      </p>
      <p>
        Coming from an artistic background, I discovered web development while
        studying Digital Culture at the University of Bergen. Programming opened
        up a new way for me to be creative. In a way it felt like discovering a
        realistic form of magic: if i could imagine something, there was a good
        chance I could bring it to life through code.
      </p>
      <p>
        Today, my primary focus is front-end development and web accessibility.
        I particularly enjoy simplifying existing code, building reusable
        components, and finding ways to make websites easier to use and
        maintain.
      </p>
      <p>
        Through my work at Jobloop, I&apos;ve also discovered how rewarding it
        is to work alongside developers who share their knowledge, explore new
        ideas, and learn from one another.
      </p>
      <p>
        I&apos;m continually expanding my technical knowledge, with the
        long-term goal of becoming a well-rounded developer with a strong
        understanding of accessibility.
      </p>
      <Education />
      <Skills />
    </section>
  )
}
