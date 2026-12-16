type ContributionTooltipProps = {
  id: string;
  date: string;
  count: number;
  align: 'start' | 'center' | 'end';
};

const DATE_FORMAT = new Intl.DateTimeFormat('en', {
  dateStyle: 'long',
  timeZone: 'UTC',
});

export function ContributionTooltip({
  id,
  date,
  count,
  align,
}: ContributionTooltipProps) {
  const countLabel = count === 1 ? 'contribution' : 'contributions';
  const position =
    align === 'start'
      ? 'left-0'
      : align === 'end'
        ? 'right-0'
        : 'left-1/2 -translate-x-1/2';
  const arrowPosition =
    align === 'start'
      ? 'left-1.5'
      : align === 'end'
        ? 'right-1.5'
        : 'left-1/2 -translate-x-1/2';

  // TODO: Fix wide tooltip on the edge making the graph overflow.
  return (
    <span
      id={id}
      role='tooltip'
      className={`
        pointer-events-none absolute bottom-full z-20 mb-2 w-max
        max-w-[calc(100vw-2rem)] rounded border border-muted bg-surface px-2
        py-1 text-center text-xs text-text shadow-lg ${position}
      `}
    >
      <time dateTime={date}>
        {DATE_FORMAT.format(new Date(`${date}T00:00:00Z`))}
      </time>
      <span className='block'>
        {count} {countLabel}
      </span>
      <span
        aria-hidden='true'
        className={`
          absolute -bottom-1 size-2 rotate-45 border-r border-b border-muted
          bg-surface ${arrowPosition}
        `}
      />
    </span>
  );
}
