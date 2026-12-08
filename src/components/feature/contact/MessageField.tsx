'use client'

import { useState } from 'react';

type Props = {
  required: React.ReactNode,
  isPending: boolean,
}

export function MessageField({required, isPending}: Props) {
  const [countAnnouncement, setCountAnnouncement] = useState('');
  const [value, setValue] = useState('');
  const maxLength = 2000;

  const [touched, setTouched] = useState(false);

  const error =
    value.length > maxLength
      ? 'Message must be 2000 characters or fewer.'
      : touched && value.length > 0 && value.length < 10
        ? 'Message must be at least 10 characters.'
        : '';

  return (
    <fieldset
      disabled={isPending}
      className='flex flex-col gap-2'
    >
      <label htmlFor='message'>Message{required}</label>
      <textarea
        id='message'
        name='message'
        placeholder='Your message'
        rows={4}
        minLength={10}
        value={value}
        aria-describedby='message-error'
        aria-invalid={Boolean(error)}
        onBlur={() => setTouched(true)}
        onChange={e => {
          const text = e.currentTarget.value;
          const previousLength = value.length;
          const length = text.length;

          setValue(text);
          setTouched(false);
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
        <span
          style={{
            color: `color-mix(in srgb, var(--kv-white), #f87171 ${Math.min(value.length / maxLength, 1) * 100}%)`,
          }}
        >
          {value.length} / {maxLength} characters used
        </span>
        <span id='message-error' className='text-red-400' aria-live='polite'>
          {error}
        </span>
      </div>
    </fieldset>
  )
}
