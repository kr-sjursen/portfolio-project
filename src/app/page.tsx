import { Hero } from '@/components/feature/landing/Hero';
import { FeaturedProjects } from '@/components/feature/landing/FeaturedProjects';
import { About } from '@/components/feature/landing/About';
import { Accessibility } from '@/components/feature/landing/Accessibility';
import { ContactCTA } from '@/components/feature/landing/ContactCTA';

export default function Home() {
  return (
    <main
      id='main'
      className='relative mx-auto w-full max-w-[98%] text-kv-white'
    >
      <Hero />
      <About />
      <Accessibility />
      <FeaturedProjects />
      <ContactCTA />
    </main>
  );
}
