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
      className='
        flex flex-col gap-6 max-w-300
        mx-auto mb-8 px-10 py-8
      '
      aria-labelledby='contact-title'
    >
      <div className='
        flex flex-col gap-4 mb-2
        text-center
      '>
        <h2
          id='contact-title'
          className='text-4xl'
        >
          Let&apos;s Talk!
        </h2>
        <p>
          I&apos;m interested in front-end development opportunities where I can
          contribute to building accessible and meaningful digital experiences.
        </p>
        <p>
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
