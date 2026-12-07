'use client'

import { useEffect, useState } from 'react';

type Props = {
  required: React.ReactNode
}

export function MessageField({required}: Props) {
  const [countAnnouncement, setCountAnnouncement] = useState('');
  const [value, setValue] = useState('');
  const maxLength = 2000;

  useEffect(() => {
    if (value.length <= maxLength) return;

    const timer = setTimeout(() => {
      setCountAnnouncement('Message must be 2000 characters or fewer.');
    }, 1000);

    return () => clearTimeout(timer);
  }, [value]);

  // TODO: Announce too short message error (maybe only when user tries to submit)
  // TODO: Wait with display and announcement of too short message until user stops typing
  // TODO: Make the error discoverable on refocus
  // TODO: Consider changing the character limit only being visible later, and instead communicate the limit before typing.
  // TODO: Fix error not being associated with the textarea (aria-describedby).
  // TODO: Aria-invalid should also reflect other reported validation errors.
  // TODO: Short-message errors appear immediately, consider validating on blur or submit instead.
  return (
    <div className='flex flex-col gap-2'>
      <label htmlFor='message'>Message{required}</label>
      <textarea
        id='message'
        name='message'
        aria-invalid={value.length > maxLength}
        placeholder='Your message'
        rows={4}
        minLength={10}
        onChange={e => {
          const text = e.currentTarget.value;
          const previousLength = value.length;
          const length = text.length;

          setValue(text);
          e.currentTarget.setCustomValidity(
            length > maxLength ? 'Message must be 2000 characters or fewer.' : ''
          );

          const crossedMilestone = [1800, 1900, 1950, 2000].some(
            milestone => previousLength < milestone && length >= milestone
          );

          if (length > maxLength || length < previousLength) {
            setCountAnnouncement('');
          } else if (crossedMilestone) {
            setCountAnnouncement(`${maxLength - length} characters left.`);
          }
        }}
        className='w-full min-h-24 px-4 p-2 field-sizing-content bg-portfolio-primary text-kv-white border border-portfolio-tertiary rounded-md focus:outline-1 focus:outline-portfolio-accent'
        required
      />
      <div className='flex flex-wrap items-center justify-between gap-2 text-sm'>
        <span className='sr-only' aria-live='polite'>
          {countAnnouncement}
        </span>
        {value.length > maxLength * 0.75 && (
          <span
            style={{
              color: `color-mix(in srgb, var(--portfolio-accent-light), #f87171 ${Math.min(value.length / maxLength, 1) * 100}%)`,
            }}
          >
            {value.length} / {maxLength} characters used
          </span>
        )}
        <span id='message-error' className='text-red-400'>
          {value.length > maxLength && 'Message must be 2000 characters or fewer.'}
          {( value.length > 0 && value.length < 10) && 'Message must be at least 10 characters.'}
        </span>
      </div>
    </div>
  )
}