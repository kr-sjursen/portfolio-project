import { ContributionTooltip } from './ContributionTooltip';

type ContributionDay = {
  date: string;
  weekday: number;
  contributionCount: number;
  color: string;
};

type Week = {
  contributionDays: ContributionDay[];
};

export function ContributionGrid({ weeks }: { weeks: Week[] }) {
  const monthLabels = weeks.flatMap((week, weekIndex) => {
    const monthStart = week.contributionDays.find((day) => day.date.endsWith('-01'));

    if (!monthStart) return [];

    return [
      {
        weekIndex,
        label: new Intl.DateTimeFormat('en', {
          month: 'short',
          timeZone: 'UTC',
        }).format(new Date(`${monthStart.date}T00:00:00Z`)),
      },
    ];
  });

  // TODO: Ensure that the grid can be navigated easily and is accessible
  // TODO: Deal with every day with contributions now having tabIndex={0}, which reintroduces potential lengthy keyboard navigation.
  // TODO: Fix touch interactions being explicitly excluded from pointer-based tooltip activation.
  // TODO: Improve layout and fix cells not being 1:1 aspect ratio
  // TODO: Consider hiding the day labels.
  // TODO: Change contribution colors to match theme.
  return (
    <div className='
      relative flex justify-center order-1 overflow-x-auto
    '>
      <table
        className='
          table-fixed border-separate border-spacing-1
        '
        style={{ width: `calc(2rem + ${weeks.length}rem + 0.5rem)` }}
      >
        <caption className='sr-only'>Contribution Graph</caption>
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
              const last = week.contributionDays[week.contributionDays.length - 1];
              const month = monthLabels.find(label => label.weekIndex === weekIndex);

              return (
                <th key={weekIndex} scope='col' className='relative h-4 p-0'>
                  <span className='sr-only'>
                    {first && last
                      ? `Week: ${first.date} to ${last.date}`
                      : `Week ${weekIndex + 1}`}
                  </span>
                  {month && (
                    <span
                      aria-hidden='true'
                      className='absolute left-0 top-0 whitespace-nowrap text-xs font-normal'
                    >
                      {month.label}
                    </span>
                  )}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
            .map((weekday, weekdayIndex) => (
              <tr key={weekday}>
                <th scope='row' className='p-0 text-left text-xs font-normal'>
                  {weekday.slice(0, 3)}
                  <span className='sr-only'>{weekday.slice(3)}</span>
                </th>
                {weeks.map((week, weekIndex) => {
                  const day = week.contributionDays.find(
                    day => day.weekday === weekdayIndex
                  );

                  if (!day) {
                    return <td key={weekIndex} aria-label='No data' />;
                  }

                  return (
                    <td
                      key={day.date}
                      className='h-3 w-3 aspect-square rounded-sm p-0'
                      style={{ backgroundColor: day.color }}
                      aria-label={
                        day.contributionCount === 0
                          ? `No contributions on ${day.date}`
                          : undefined
                      }
                    >
                      {day.contributionCount > 0 && (
                        <ContributionTooltip
                          date={day.date}
                          count={day.contributionCount}
                          color={day.color}
                          alignRight={weekIndex >= weeks.length / 2}
                        />
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
}
