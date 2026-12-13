import { projects } from '@/util/projects';
import { ProjectCard } from '@/components/cards/ProjectCard';
import { LinkButton } from '@/components/buttons/LinkButtons';
import { FaGithub } from 'react-icons/fa';

export function FeaturedProjects() {
  /**
   * Notes:
   * - Consider a "load more projects" button at the end?
   * - Choose how many to show on initial load based on screen size
   * - Start with a few well-presented projects rather than many
   */
  return (
    <section
      id='projects'
      aria-labelledby='projects-title'
      className='
        flex flex-col gap-10 mx-8 px-6 pt-16 pb-20 justify-between
        border-b border-muted
      '
    >
      <div className='
        flex flex-col gap-4 w-full
        row-span-2
      '>
        <h2
          id='projects-title'
          className='
            flex flex-col
            text-5xl
          '
        >
          Featured Projects
        </h2>
        <p className='
          order-first text-md font-mono text-lg
          text-portfolio-accent *:hover:text-portfolio-accent-light
        '>
          <span aria-hidden='true'>03 / </span>Selected work
        </p>
      </div>
        {projects.length === 0 && (
          <section
            id='no-projects'
            className='
              px-4 py-6 bg-portfolio-secondary
              border border-portfolio-tertiary rounded-lg
            '
            aria-labelledby='no-projects-title'
          >
            <h3 id='no-projects-title' className='text-center mb-2'>
              No projects found
            </h3>
            <p className='text-center'>
              There seems to be a problem loading my projects, please consider taking a look at my GitHub or try again later.
            </p>
          </section>
        )}
        {projects.length > 0 &&  (
          <ul className='
            flex flex-row flex-wrap lg:flex-nowrap justify-around gap-4
            content-stretch
          '>
            {projects.filter(p => p.featured).map((project, index) => (
              <ProjectCard
                key={index}
                Title={project.title}
                Description={project.description}
                Tech={project.stack}
                Href={project.projectLink}
                CaseLink={project.caseStudyPath}
                Github={project.github}
              />
            ))}
          </ul>
        )}
      <div className='flex flex-col items-center gap-4'>
        <p>Find more of my projects on GitHub:</p>
        <LinkButton
          Path='https://github.com/kr-sjursen'
          Text='My GitHub profile'
          Icon={<FaGithub />}
          className='w-fit'
          IsExternal
        />
      </div>
    </section>
  )
}
