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
  // TODO: The visual table columns represent weeks, while the actual HTML table rows represent weeks. This creates a mismatch between the visual and semantic structure.
  // TODO: Fix touch interactions being explicitly excluded from pointer-based tooltip activation.
  // TODO: Move the overflow-x-auto from the table to the container div as a surrounding scroll container.
  return (
    <div className='relative order-1 mb-2'>
      <table className='overflow-x-auto'>
        <caption className='sr-only'>Contribution Graph</caption>
        <thead>
          <tr
            className='grid w-max gap-1'
            style={{ gridTemplateColumns: `repeat(${weeks.length}, 0.75rem)` }}
          >
            {monthLabels.map(({ weekIndex, label }) => (
              <th
                key={weekIndex}
                className='whitespace-nowrap text-left text-xs font-normal'
                style={{ gridColumnStart: weekIndex + 1 }}
              >
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className='flex w-max gap-1'>
          {weeks.map((week, weekIndex) => (
            <tr
              key={week.contributionDays[0].date}
              className='grid grid-rows-7 gap-1'
            >
              {week.contributionDays.map((day) => (
                <td
                  key={day.date}
                  className='h-3 w-3 rounded-sm'
                  style={{
                    backgroundColor: day.color,
                    gridRowStart: day.weekday + 1,
                  }}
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
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
