'use client';

import { useEffect, useId, useRef, useState } from 'react';

type ContributionTooltipProps = {
  date: string;
  count: number;
  color: string;
  alignRight?: boolean;
};

export function ContributionTooltip({
  date,
  count,
  color,
  alignRight = false,
}: ContributionTooltipProps) {
  const tooltipId = useId();
  const dayRef = useRef<HTMLSpanElement>(null);
  const hovering = useRef(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setOpen(false);
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [open]);

  const description = `${count} ${count === 1 ? 'contribution' : 'contributions'}`;

  const parsedDate = new Date(`${date}T00:00:00Z`);
  const day = parsedDate.getUTCDate();
  const suffix =
    day % 100 >= 11 && day % 100 <= 13
      ? 'th'
      : day % 10 === 1
        ? 'st'
        : day % 10 === 2
          ? 'nd'
          : day % 10 === 3
            ? 'rd'
            : 'th';

  const month = new Intl.DateTimeFormat('en', {
    month: 'long',
    timeZone: 'UTC',
  }).format(parsedDate);

const formattedDate = `${month} ${day}${suffix} ${parsedDate.getUTCFullYear()}`;

// TODO: Consider centering the tooltip above the day block.
// TODO: Add a comic book style arrow to the tooltip to point to the day block.
// TODO: Currently each tooltip is a separate client component with its own state and effects. This should be centralized for better performance.
  return (
    <div
      className='relative h-full w-full hover:z-10 focus-within:z-10'
      onPointerEnter={(event) => {
        if (event.pointerType === 'touch') return;
        hovering.current = true;
        setOpen(true);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === 'touch') return;
        hovering.current = false;
        if (document.activeElement !== dayRef.current) setOpen(false);
      }}
    >
      <span
        ref={dayRef}
        role='img'
        tabIndex={0}
        aria-label='Contribution activity'
        aria-describedby={tooltipId}
        className='block h-full w-full rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2'
        style={{ backgroundColor: color }}
        onFocus={() => setOpen(true)}
        onBlur={() => {
          if (!hovering.current) setOpen(false);
        }}
      />
      <span
        id={tooltipId}
        role='tooltip'
        hidden={!open}
        className={`
          absolute top-full whitespace-nowrap rounded bg-black px-2 py-1
          text-center text-xs text-white
          ${alignRight ? 'right-0' : 'left-0'}
        `}
      >
        <time dateTime={date} className='block'>
          {formattedDate}
        </time>
        <span className='block'>{description}</span>
      </span>
    </div>
  );
}
