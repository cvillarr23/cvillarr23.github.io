import snapshot from './pm-stats.json';

export interface WeeklyPoint {
  week: string;
  created: number;
  closed: number;
  prsMerged: number;
  cumCreated: number;
  cumClosed: number;
  open: number;
}

export interface RepoStats {
  name: string;
  issues: number;
  closedIssues: number;
  prsMerged: number;
  medianDaysToClose: number | null;
}

export interface Epic {
  number: number;
  title: string;
  state: 'open' | 'closed';
  total: number;
  completed: number;
}

export interface PmStats {
  generatedAt: string;
  owner: string;
  repos: RepoStats[];
  totals: {
    issues: number;
    closedIssues: number;
    openIssues: number;
    prsMerged: number;
    medianDaysToClose: number | null;
  };
  weekly: WeeklyPoint[];
  epics: Epic[];
}

export const pmStats: PmStats = snapshot as PmStats;
