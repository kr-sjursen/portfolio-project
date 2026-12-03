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
    const date =
      monthStart?.date ?? (weekIndex === 0 ? week.contributionDays[0]?.date : undefined);

    if (!date) return [];

    return [
      {
        weekIndex,
        label: new Intl.DateTimeFormat('en', {
          month: 'short',
          timeZone: 'UTC',
        }).format(new Date(`${date}T00:00:00Z`)),
      },
    ];
  });

  // TODO: Only show month names where the 1st of the month appears
  // TODO: Only show every other month label
  // TODO: Add contribution count tooltip
  // TODO: Ensure that the grid can be navigated easily
  // TODO: Ensure the grid is accessible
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
          {weeks.map((week) => (
            <tr
              key={week.contributionDays[0].date}
              className='grid grid-rows-7 gap-1'
            >
              {week.contributionDays.map((day) => (
                <th
                  key={day.date}
                  aria-label={`${day.contributionCount} contributions on ${day.date}`}
                  className='h-3 w-3 rounded-sm'
                  style={{
                    backgroundColor: day.color,
                    gridRowStart: day.weekday + 1,
                  }}
                />
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
