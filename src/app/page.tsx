import { Hero } from '@/components/feature/landing/Hero';
import { GithubGraph } from '@/components/feature/projects/GithubGraph';
import { FeaturedProjects } from '@/components/feature/landing/FeaturedProjects';
import { About } from '@/components/feature/landing/About';
import { Accessibility } from '@/components/feature/landing/Accessibility';
import { ContactCTA } from '@/components/feature/landing/ContactCTA';
import { Suspense } from 'react';

export default function Home() {
  return (
    <main
      id='main'
      className='relative mx-auto w-full max-w-[98%] text-kv-white'
    >
      <Hero />
      <Suspense // TODO: Move this to somewhere more reasonable.
        fallback={<p>Loading GitHub contributions…</p>}
      >
        <GithubGraph />
      </Suspense>
      <About />
      <Accessibility />
      <FeaturedProjects />
      <ContactCTA />
    </main>
  );
}
