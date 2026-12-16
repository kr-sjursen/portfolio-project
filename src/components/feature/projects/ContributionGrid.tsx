'use client';

import { useRef, useState, type KeyboardEvent } from 'react';
import { ContributionTooltip } from './ContributionTooltip';

type ContributionLevel =
  | 'NONE'
  | 'FIRST_QUARTILE'
  | 'SECOND_QUARTILE'
  | 'THIRD_QUARTILE'
  | 'FOURTH_QUARTILE';

type ContributionDay = {
  date: string;
  weekday: number;
  contributionCount: number;
  contributionLevel: ContributionLevel;
};

type Week = {
  contributionDays: ContributionDay[];
};

const WEEKDAYS = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
];

const DATE_FORMAT = new Intl.DateTimeFormat('en', {
  dateStyle: 'long',
  timeZone: 'UTC',
});

const LEVEL_CLASSES: Record<ContributionLevel, string> = {
  NONE: 'border border-muted bg-surface',
  FIRST_QUARTILE: 'bg-accent/25',
  SECOND_QUARTILE: 'bg-accent/50',
  THIRD_QUARTILE: 'bg-accent/75',
  FOURTH_QUARTILE: 'bg-accent',
};

const TOOLTIP_ID = 'contribution-tooltip';

function formatDate(date: string) {
  return DATE_FORMAT.format(new Date(`${date}T00:00:00Z`));
}

export function ContributionGrid({ weeks }: { weeks: Week[] }) {
  const days = weeks.flatMap((week) => week.contributionDays);
  const dayIndexes = new Map(days.map((day, index) => [day.date, index]));
  const dayButtons = useRef(new Map<string, HTMLButtonElement>());
  const hoveredDate = useRef<string | null>(null);
  const [activeDate, setActiveDate] = useState(days[0]?.date ?? null);
  const [openDate, setOpenDate] = useState<string | null>(null);

  const tabStopDate =
    activeDate && dayIndexes.has(activeDate) ? activeDate : days[0]?.date;

  function handleKeyDown(
    event: KeyboardEvent<HTMLButtonElement>,
    day: ContributionDay
  ) {
    if (event.key === 'Escape') {
      setOpenDate(null);
      return;
    }

    const offsets: Record<string, number> = {
      ArrowUp: -1,
      ArrowDown: 1,
      ArrowLeft: -7,
      ArrowRight: 7,
    };

    const offset = offsets[event.key];
    const index = dayIndexes.get(day.date);
    if (offset === undefined || index === undefined) return;

    const nextDay = days[index + offset];
    if (!nextDay) return;

    event.preventDefault();
    dayButtons.current.get(nextDay.date)?.focus();
  }

  return (
    <div className='order-1 flex max-w-full justify-center overflow-x-auto pt-6'>
      <div>
        <table className='w-max table-fixed border-separate border-spacing-1'>
          <caption className='sr-only'>Contribution graph</caption>
          <colgroup>
            <col style={{ width: '2rem' }} />
            {weeks.map((_, index) => (
              <col key={index} style={{ width: '0.75rem' }} />
            ))}
          </colgroup>
          <thead>
            <tr>
              <th scope='col'>
                <span className='sr-only'>Weekday</span>
              </th>
              {weeks.map((week, weekIndex) => {
                const first = week.contributionDays[0];
                const last =
                  week.contributionDays[week.contributionDays.length - 1];
                const monthStart = week.contributionDays.find((day) =>
                  day.date.endsWith('-01')
                );

                return (
                  <th
                    key={weekIndex}
                    scope='col'
                    className='relative h-4 p-0'
                  >
                    <span className='sr-only'>
                      {first && last
                        ? `Week: ${first.date} to ${last.date}`
                        : `Week ${weekIndex + 1}`}
                    </span>
                    {monthStart && (
                      <span
                        aria-hidden='true'
                        className='
                          absolute top-0 left-0 whitespace-nowrap text-xs
                          font-normal
                        '
                      >
                        {new Intl.DateTimeFormat('en', {
                          month: 'short',
                          timeZone: 'UTC',
                        }).format(new Date(`${monthStart.date}T00:00:00Z`))}
                      </span>
                    )}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {WEEKDAYS.map((weekday, weekdayIndex) => (
              <tr key={weekday}>
                <th scope='row' className='p-0 text-left text-xs font-normal'>
                  {weekday.slice(0, 3)}
                  <span className='sr-only'>{weekday.slice(3)}</span>
                </th>
                {weeks.map((week, weekIndex) => {
                  const day = week.contributionDays.find(
                    (item) => item.weekday === weekdayIndex
                  );

                  if (!day) {
                    return <td key={weekIndex} aria-hidden='true' />;
                  }

                  const countLabel =
                    day.contributionCount === 1
                      ? 'contribution'
                      : 'contributions';
                  const tooltipAlign =
                    weekIndex < 3
                      ? 'start'
                      : weekIndex >= weeks.length - 3
                        ? 'end'
                        : 'center';

                  return (
                    <td key={day.date} className='p-0'>
                      <button
                        ref={(element) => {
                          if (element) dayButtons.current.set(day.date, element);
                          else dayButtons.current.delete(day.date);
                        }}
                        type='button'
                        tabIndex={day.date === tabStopDate ? 0 : -1}
                        aria-label={`${formatDate(day.date)}: ${day.contributionCount} ${countLabel}`}
                        aria-describedby={
                          openDate === day.date ? TOOLTIP_ID : undefined
                        }
                        className={`
                          relative block h-3 w-3 aspect-square rounded-sm
                          hover:z-10 focus:z-10 focus-visible:outline-2
                          focus-visible:outline-offset-2
                          focus-visible:outline-accent
                          ${LEVEL_CLASSES[day.contributionLevel]}
                        `}
                        onFocus={() => {
                          setActiveDate(day.date);
                          setOpenDate(day.date);
                        }}
                        onBlur={() => {
                          if (hoveredDate.current !== day.date) {
                            setOpenDate(null);
                          }
                        }}
                        onPointerEnter={(event) => {
                          if (event.pointerType === 'touch') return;
                          hoveredDate.current = day.date;
                          setOpenDate(day.date);
                        }}
                        onPointerLeave={(event) => {
                          if (event.pointerType === 'touch') return;
                          hoveredDate.current = null;
                          if (document.activeElement !== event.currentTarget) {
                            setOpenDate(null);
                          }
                        }}
                        onClick={() => setOpenDate(day.date)}
                        onKeyDown={(event) => handleKeyDown(event, day)}
                      >
                        {openDate === day.date && (
                          <ContributionTooltip
                            id={TOOLTIP_ID}
                            date={day.date}
                            count={day.contributionCount}
                            align={tooltipAlign}
                          />
                        )}
                      </button>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>

        <p className='
          mt-2 flex items-center justify-center gap-1 text-xs text-muted
        '>
          Contribution volume: none to more
          {Object.values(LEVEL_CLASSES).map((className, index) => (
            <span
              key={index}
              aria-hidden='true'
              className={`h-3 w-3 rounded-sm ${className}`}
            />
          ))}
        </p>
      </div>
    </div>
  );
}
