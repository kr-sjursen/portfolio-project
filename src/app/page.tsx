import { Hero } from '@/components/feature/landing/Hero';
import { FeaturedProjects } from '@/components/feature/landing/FeaturedProjects';
import { About } from '@/components/feature/landing/About';
import { Accessibility } from '@/components/feature/landing/Accessibility';
import { ContactCTA } from '@/components/feature/landing/ContactCTA';
import { LayoutCard } from '@/components/cards/LayoutCard';

const content = [
  {
    id: 'about',
    labelledby: 'about-title',
    component: <About />
  },
  {
    id: 'accessibility',
    labelledby: 'accessibility-title',
    component: <Accessibility />
  },
  {
    id: 'projects',
    labelledby: 'projects-title',
    component: <FeaturedProjects />
  },
  {
    id: 'contact',
    labelledby: 'contact-title',
    component: <ContactCTA />
  }
];

export default function Home() {
  return (
    <main
      id='main'
      className='relative mx-auto w-full max-w-[98%] text-kv-white'
    >
      <Hero />

      {content.map(c => (
        <LayoutCard key={c.id} id={c.id} labelledby={c.labelledby}>
          {c.component}
        </LayoutCard>
      ))}
    </main>
  );
}
