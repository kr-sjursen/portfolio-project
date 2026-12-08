'use client';

import Form from 'next/form';
import { FaPen } from 'react-icons/fa';
import { IoPerson, IoMailSharp } from 'react-icons/io5';
import { LinkButton } from '@/components/buttons/LinkButtons';
import { MessageField } from '@/components/feature/contact/MessageField';
import { useState, useActionState } from 'react';
import { submitContact, type ContactState } from '@/app/actions/contact';

const required = <span className='text-red-400 ml-1' aria-hidden='true'>*</span>;
const data = [
  {
    id: 'full-name',
    label: 'Full name',
    type: 'text',
    placeholder: 'Your Full Name',
    icon: <IoPerson />,
    maxLength: 100,
    required: true
  },
  {
    id: 'email',
    label: 'Email',
    type: 'email',
    placeholder: 'you@example.com',
    icon: <IoMailSharp />,
    maxLength: 254,
    required: true
  },
  {
    id: 'subject',
    label: 'Subject',
    type: 'text',
    placeholder: "What's this about?",
    icon: <FaPen />,
    maxLength: 200,
    required: true
  }
] as const;

type FieldId = (typeof data)[number]['id'];

const emptyFields: Record<FieldId, string> = {
  'full-name': '',
  email: '',
  subject: ''
};

type Field = (typeof data)[number];
function getFieldError(field: Field, input: HTMLInputElement): string {
  const value = input.value.trim();

  if (input.value === '') return '';

  if (!value) return `${field.label} is required.`;
  if (value.length > field.maxLength) {
    return `${field.label} must be ${field.maxLength} characters or fewer.`;
  }

  if (
    field.id === 'email' &&
    (input.validity.typeMismatch || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
  ) {
    return 'Enter a valid email address.'
  }

  return '';
}

// TODO: Implement spam protection.
export function ContactForm() {
  const [fields, setFields] = useState(emptyFields);
  const [errors, setErrors] = useState<Partial<Record<FieldId, string>>>({});
  const [messageKey, setMessageKey] = useState(0);
  const initialState: ContactState = { status: 'idle', message: ''};

  const [state, formAction, isPending] = useActionState(
    async (previousState: ContactState, formData: FormData): Promise<ContactState> => {
      try {
        const result = await submitContact(previousState, formData);

        if (result.status === 'success') {
          setErrors({});
          setFields(emptyFields);
          setMessageKey(key => key + 1);
        }

        return result;
      } catch {
        console.error('Contact form request failed.');
        return {
          status: 'error',
          message: 'Your message could not be sent. Please try again later.'
        };
      }
    },
    initialState
  );

  return (
    <Form
      action={formAction}
      id='contact-form'
      className='flex flex-col wrap gap-x-2 gap-y-4 px-6 py-4 justify-center w-full bg-portfolio-secondary border border-portfolio-tertiary rounded-xl text-sm'
      aria-labelledby='contact-form-title'
    >
      <h3
        id='contact-form-title'
        className='mx-auto mb-2 px-4 w-fit text-xl text-center border-b border-portfolio-accent'
      >
        Contact Me
      </h3>
      <div className='flex flex-col sm:flex-row flex-wrap gap-4'>
        {data.map(d => (
          <fieldset
            key={d.id}
            disabled={isPending}
            className={`
              flex flex-col gap-1
              ${d.id === 'subject' ? 'sm:w-full' : 'sm:w-[calc(50%-0.5rem)]'}
            `}
          >
            <label
              htmlFor={d.id}
              className='w-fit'
            >
              {d.label}{d.required ? required : ''}
            </label>
            <div className='group flex flex-row gap-3 w-full px-1 items-center border border-portfolio-tertiary rounded-md bg-portfolio-primary'>
              <span
                className='ml-1 group-focus-within:text-portfolio-accent'
                aria-hidden='true'
              >
                {d.icon}
              </span>
              <input
                id={d.id}
                name={d.id}
                type={d.type}
                placeholder={d.placeholder}
                value={fields[d.id]}
                required={d.required}
                aria-invalid={Boolean(errors[d.id])}
                aria-describedby={`${d.id}-error`}
                onBlur={e => {
                  const error = getFieldError(d, e.currentTarget);
                  e.currentTarget.setCustomValidity(error);
                  setErrors(current => ({ ...current, [d.id]: error }));
                }}
                onInvalid={e => {
                  const error = getFieldError(d, e.currentTarget);
                  e.currentTarget.setCustomValidity(error);
                  setErrors(current => ({ ...current, [d.id]: error }));
                }}
                onChange={e => {
                  const input = e.currentTarget;
                  input.setCustomValidity(getFieldError(d, input));
                  setFields(current => ({ ...current, [d.id]: input.value }));
                  setErrors(current => ({ ...current, [d.id]: '' }));
                }}
                className='w-full py-1 my-1 rounded-xs focus:outline-1 focus:outline-offset-3 focus:outline-portfolio-accent'
              />
            </div>
            <span id={`${d.id}-error`} className='text-red-400' aria-live='polite'>
              {errors[d.id]}
            </span>
          </fieldset>
        ))}
      </div>
      <MessageField
        key={messageKey}
        required={required}
        isPending={isPending}
      />
      <fieldset disabled={isPending}>
        <LinkButton
          Text='Send'
          Type='submit'
          Style='w-full'
          IsButton
        />
      </fieldset>
      {state.status !== 'idle' && (
        <p role={state.status === 'error' ? 'alert' : 'status'}>
          {state.message}
        </p>
      )}
      {isPending && <p role='status'>Sending...</p>}
    </Form>
  );
}
