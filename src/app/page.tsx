import { Hero } from '@/components/feature/landing/Hero';
import { FeaturedProjects } from '@/components/feature/landing/FeaturedProjects';
import { About } from '@/components/feature/landing/About';
import { Accessibility } from '@/components/feature/landing/Accessibility';
import { ContactCTA } from '@/components/feature/landing/ContactCTA';

// TODO: Make a combined component for the h2 and subtitle sections.
export default function Home() {
  return (
    <main
      id='main'
      className='relative w-full text-kv-white'
    >
      <Hero />
      <About />
      <Accessibility />
      <FeaturedProjects />
      <ContactCTA />
    </main>
  );
}
