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
        I build accessible web experiences. I enjoy creating user-friendly
        websites. I focus on accessibility.
      </p>
      <p className='mb-4'>
        I also enjoy studying Digital Culture, which has shaped my view on
        technology and how society uses it. Once I started, I couldn&apos;t stop
        learning new things about how technology has shaped society, and
        culture.
      </p>
      <p className='mb-4'>
        On my free time, I enjoy coding, putting together modlists for games, and reading.
      </p>
      <Education />
      <Skills />
    </section>
  )
}
