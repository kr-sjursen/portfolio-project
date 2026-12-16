import { connection } from 'next/server';
import { cacheLife } from 'next/cache';
import { ContributionGrid } from './ContributionGrid';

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

type ContributionCalendar = {
  totalContributions: number;
  weeks: {
    contributionDays: ContributionDay[];
  }[];
};

type GitHubResponse = {
  data?: {
    user?: {
      contributionsCollection: {
        contributionCalendar: ContributionCalendar;
      };
    } | null;
  };
  errors?: { message: string }[];
};

const WEEKS_TO_SHOW = 52;

const query = `
  query Contributions($login: String!) {
    user(login: $login) {
      contributionsCollection {
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays {
              date
              weekday
              contributionCount
              contributionLevel
            }
          }
        }
      }
    }
  }
`;

async function getContributionCalendar(): Promise<ContributionCalendar> {
  'use cache';
  cacheLife('hours');

  const token = process.env.GITHUB_TOKEN;
  if (!token) throw new Error('GITHUB_TOKEN is not configured');

  const response = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      query,
      variables: { login: 'kr-sjursen' },
    }),
  });

  if (!response.ok) {
    throw new Error(`GitHub request failed: ${response.status}`);
  }

  const result: GitHubResponse = await response.json();

  if (result.errors?.length) {
    throw new Error(
      `GitHub GraphQL error: ${result.errors.map(({ message }) => message).join(', ')}`
    );
  }

  const calendar =
    result.data?.user?.contributionsCollection.contributionCalendar;

  if (!calendar) {
    throw new Error('GitHub contribution calendar not found');
  }

  return calendar;
}

export async function GithubGraph() {
  await connection();

  let calendar: ContributionCalendar;

  try {
    calendar = await getContributionCalendar();
  } catch (error) {
    console.error('Unable to load GitHub contributions:', error);

    return (
      <p className='
        mx-auto rounded-lg border border-muted bg-surface px-4 py-3 text-center
      '>
        GitHub activity is temporarily unavailable.{' '}
        <a
          className='text-accent underline'
          href='https://github.com/kr-sjursen'
        >
          Visit my GitHub profile.
        </a>
      </p>
    );
  }

  const weeks = calendar.weeks.slice(-WEEKS_TO_SHOW);
  const contributionLabel =
    calendar.totalContributions === 1 ? 'contribution' : 'contributions';

  return (
    <section
      id='github-contributions'
      className='
        mx-auto flex flex-col w-fit min-w-0 max-w-full px-4 pt-4 pb-6 rounded-lg
        bg-surface
      '
      aria-labelledby='github-contributions-title'
    >
      <h2
        id='github-contributions-title'
        className='order-first text-center text-xl!'
      >
        GitHub Activity
      </h2>

      <p className='mt-2 text-center text-sm text-muted'>
        {calendar.totalContributions} {contributionLabel} in the past year
      </p>

      <ContributionGrid weeks={weeks} />
    </section>
  );
}
