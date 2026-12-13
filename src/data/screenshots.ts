import type { ImageMetadata } from 'astro';
import devboxDashboard from '../assets/screenshots/devbox-dashboard.png';
import devboxDashboardPhone from '../assets/screenshots/devbox-dashboard-phone.png';
import devboxPmWorkspace from '../assets/screenshots/devbox-pm-workspace.png';
import gamedayLineup from '../assets/screenshots/gameday-lineup.png';
import gamedayLive from '../assets/screenshots/gameday-live.png';
import gamedayPhone from '../assets/screenshots/gameday-phone.png';
import jobsChain from '../assets/screenshots/jobs-chain.png';
import tradeFinder from '../assets/screenshots/trade-finder.png';
import tradesOverview from '../assets/screenshots/trades-overview.png';

export interface Screenshot {
  id: string;
  /** Pass to `<Image>` / `<Picture>` from `astro:assets`. */
  image: ImageMetadata;
  alt: string;
  /** The product feature the screen shows. */
  feature: string;
  /** Storybook story the image was captured from (fantasy-web-ui). */
  storyId?: string;
  /** Where a capture without a Storybook story came from. */
  source?: string;
}

// Devbox screens come from a throwaway demo instance with made-up sessions. Its
// agents are stand-ins that report state through devbox's own hooks. The
// dashboard captures hide each card's Folder and Repository rows, which showed
// the demo's scratch paths.
const DEVBOX_DEMO = 'devbox 0.2.8 demo instance, stand-in agents';

// Fantasy screens are captured from the fantasy-web-ui Storybook, which runs on
// fake fixtures only.
export const screenshots = [
  {
    id: 'devbox-pm-workspace',
    image: devboxPmWorkspace,
    alt: 'Devbox PM session page: a rail lists three child sessions with their states (one waiting on a permission prompt, one working, one done), the selected child’s terminal shows read-only with its pending “Run the test suite?” prompt, and a sidebar shows the PM’s agent status and release notes.',
    feature: 'PM workspace: child states, read-only terminal preview and session notes',
    source: DEVBOX_DEMO,
  },
  {
    id: 'devbox-dashboard',
    image: devboxDashboard,
    alt: 'Devbox dashboard grouped by parent session: a PM card shows it is working with two unread messages and three children (one waiting, one working, one done), above cards for each child with its own state badge.',
    feature: 'Session dashboard grouped by parent',
    source: DEVBOX_DEMO,
  },
  {
    id: 'devbox-dashboard-phone',
    image: devboxDashboardPhone,
    alt: 'The devbox dashboard on a phone-width screen, with the PM session card stacked above its children’s summary.',
    feature: 'Dashboard on a phone',
    source: DEVBOX_DEMO,
  },
  {
    id: 'gameday-lineup',
    image: gamedayLineup,
    alt: 'Gameday page for a fantasy football team: a week 9 matchup header with projected margin and win chance, a bye-week warning with waiver and trade suggestions, and the starting lineup beside the opponent’s lineup.',
    feature: 'Lineup management with bye-week and suggested-move guidance',
    storyId: 'pages-gameday--default',
  },
  {
    id: 'gameday-live',
    image: gamedayLive,
    alt: 'Gameday page during live games, with a play-by-play feed of scoring plays for both teams and a panel of the NFL games in the matchup.',
    feature: 'Live scoring feed and matchup games',
    storyId: 'pages-gameday--live',
  },
  {
    id: 'trades-overview',
    image: tradesOverview,
    alt: 'Trades page with two generated trade proposals awaiting approval, each showing what is given and received, lineup gain and a final score, above a filterable trade finder.',
    feature: 'Trade proposals with scoring, awaiting human approval',
    storyId: 'pages-trades--default',
  },
  {
    id: 'trade-finder',
    image: tradeFinder,
    alt: 'Trade finder listing scored one-for-one trade options by team, with filters for position and shape, and a side panel breaking down the selected trade’s gains and lineup changes.',
    feature: 'Trade finder and trade scoring breakdown',
    storyId: 'trade-finder-tradefinder--with-details',
  },
  {
    id: 'jobs-chain',
    image: jobsChain,
    alt: 'Jobs page listing scheduled automation jobs with their last run and next slot, and a weekly chain diagram showing sync, score, refresh, set-lineup and claim-waivers steps in progress.',
    feature: 'Scheduled job orchestration and weekly job chain',
    storyId: 'pages-jobs--selected-job',
  },
  {
    id: 'gameday-phone',
    image: gamedayPhone,
    alt: 'Gameday page on a phone-width screen, with the matchup scores stacked and the opponent’s lineup shown under a Your lineup and Opponent tab switcher.',
    feature: 'Responsive mobile layout',
    storyId: 'pages-gameday--phone',
  },
] as const satisfies readonly Screenshot[];

export type ScreenshotId = (typeof screenshots)[number]['id'];
