import { Suspense } from 'react';
import { GithubGraph } from '@/components/feature/projects/GithubGraph';

export function Skills() {

  // TODO: Add more skills.
  // TODO: Give examples!
  // TODO: Consider mentioning SEO basics?
  return (
    <section
      id='technical-skills'
      className='flex flex-col gap-6'
      aria-labelledby='technical-skills-title'
    >
      <h3 id='technical-skills-title' className='text-3xl'>
        Technical toolkit
      </h3>
      <ul className=''>
        <li>
          <h4>Accessibility</h4>
          <p>
            Screen reader support, keyboard navigation, focus management,
            color contrast, etc.
          </p>
        </li>
        <li>
          <h4>HTML, CSS, JavaScript</h4>
          <p>Building semantic HTML and responsive layouts.</p>
        </li>
        <li>
          <h4>Apache, PHP, MySQL</h4>
          <p>Server and database management.</p>
        </li>
        <li>
          <h4>Next.js, React, Tailwind</h4>
          <p>Building modern web apps.</p>
        </li>
        <li>
          <h4>Git, GitHub, VS Code, Docker</h4>
          <p>Version control and development tools.</p>
        </li>
      </ul>
      <Suspense fallback={<p>Loading GitHub contributions…</p>}>
        <GithubGraph />
      </Suspense>
    </section>
  );
}
