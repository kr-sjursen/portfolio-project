import { ContactForm } from '@/components/feature/contact/ContactForm';
import { ContactCard } from '@/components/feature/contact/ContactCard';
import { contact } from '@/util/data';

const contactInfo = [
  {
    Contact: contact.email,
    Type: 'Email',
    Subtitle: 'Reach me anytime'
  },
  {
    Contact: contact.linkedin,
    Type: 'LinkedIn',
    Subtitle: 'Connect with me'
  },
  {
    Contact: contact.location,
    Type: 'Location',
    Subtitle: 'Remote work available'
  }
];

/**
 * Inspiration observations:
 * - Some add contact info in cards.
 *   - Consider adding timezone info.
 *   - State that i am available for remote work.
 * - Add backend for the contact form
 * - Set up a CMS for managing form responses.
 * - Improve title to be more engaging (like "Let's build something" but less generic)
 * - Consider adding a subtitle for context? (like "Have a project in mind? I'd love to hear about it.")
 * - What am i looking for, and why? 30-60 words.
 */
export function ContactCTA() {
  // TODO: Fix cards changing size on message length or error display.
  return (
    <section
      id='contact'
      aria-labelledby='contact-title'
      className='flex flex-col gap-10 mx-8 px-6 pt-16 pb-20 justify-between'
    >
      <div className='
        flex flex-col gap-4 max-w-prose mb-2
      '>
        <div className='
          flex flex-col gap-4 w-full
          row-span-2
        '>
          <h2 id='contact-title' className='text-3xl'>
            Let&apos;s Talk!
          </h2>
          <p className='
            order-first text-md font-mono text-lg
            text-portfolio-accent *:hover:text-portfolio-accent-light
          '>
            <span aria-hidden='true'>04 / </span>Contact
          </p>
        </div>
        <p>
          I&apos;m interested in front-end development opportunities where I can
          contribute to building accessible and meaningful digital experiences.
          I particularly enjoy collaborative environments where curiosity,
          knowledge sharing, and continuous learning are encouraged.
        </p>
        <p>
          Whether you&apos;d like to discuss a professional opportunity,
          accessibility, or web development in general, I&apos;d love to hear
          from you.
        </p>
      </div>
      <div className='flex flex-col md:flex-row flex-wrap lg:flex-nowrap gap-4'>
        <ul
          className='flex flex-col md:flex-row *:flex-1 lg:flex-col gap-4'
          aria-label='Contact info'
        >
          {contactInfo.map(info => (
            <ContactCard key={info.Type} {...info} />
          ))}
        </ul>
        <ContactForm />
      </div>
    </section>
  )
}
