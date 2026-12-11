// Snapshots public issue and pull request data for the fantasy repos into
// src/data/pm-stats.json. Run manually: `npm run pm-stats`.
//
// Auth: GITHUB_TOKEN if set, otherwise `gh auth token`. The token is only used
// for request headers; it is never written to the output.
import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const OWNER = 'cvillarr23';
const REPOS = [
  'fantasy-core-pipeline',
  'fantasy-web-ui',
  'fantasy-browser-worker',
  'fantasy-infra',
  'fantasy-project',
];
const EPIC_REPO = 'fantasy-project';
const DAY_MS = 86_400_000;
const OUT = resolve(dirname(fileURLToPath(import.meta.url)), '../src/data/pm-stats.json');

function getToken() {
  if (process.env.GITHUB_TOKEN) return process.env.GITHUB_TOKEN;
  try {
    return execFileSync('gh', ['auth', 'token'], { encoding: 'utf8' }).trim();
  } catch {
    throw new Error('Set GITHUB_TOKEN or run `gh auth login`.');
  }
}

const token = getToken();
const headers = {
  Authorization: `Bearer ${token}`,
  Accept: 'application/vnd.github+json',
  'X-GitHub-Api-Version': '2022-11-28',
  'User-Agent': 'cvillarr23-portfolio-pm-stats',
};

async function request(url, init = {}) {
  const res = await fetch(url, { ...init, headers: { ...headers, ...init.headers } });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText} for ${url}`);
  return res;
}

async function paginate(url) {
  const items = [];
  let next = url;
  while (next) {
    const res = await request(next);
    items.push(...(await res.json()));
    next = /<([^>]+)>;\s*rel="next"/.exec(res.headers.get('link') ?? '')?.[1] ?? null;
  }
  return items;
}

async function graphql(query) {
  const res = await request('https://api.github.com/graphql', {
    method: 'POST',
    body: JSON.stringify({ query }),
  });
  const body = await res.json();
  if (body.errors) throw new Error(JSON.stringify(body.errors));
  return body.data;
}

// Monday (UTC) of the ISO week containing the date, as YYYY-MM-DD.
function weekStart(date) {
  const d = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));
  d.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 6) % 7));
  return d.toISOString().slice(0, 10);
}

function median(values) {
  if (values.length === 0) return null;
  const s = [...values].sort((a, b) => a - b);
  const mid = s.length >> 1;
  return s.length % 2 ? s[mid] : (s[mid - 1] + s[mid]) / 2;
}

const round1 = (n) => (n === null ? null : Math.round(n * 10) / 10);

async function fetchRepo(repo) {
  // The issues endpoint also returns pull requests; split them apart.
  const all = await paginate(
    `https://api.github.com/repos/${OWNER}/${repo}/issues?state=all&per_page=100`,
  );
  const issues = [];
  const prs = [];
  for (const item of all) {
    if (item.pull_request) {
      if (item.pull_request.merged_at) prs.push({ mergedAt: item.pull_request.merged_at });
    } else if (item.state_reason !== 'not_planned') {
      // Duplicates and won't-do issues are not delivered work; leave them out of every stat.
      issues.push({ createdAt: item.created_at, closedAt: item.closed_at });
    }
  }
  return { repo, issues, prs };
}

async function fetchEpics() {
  const data = await graphql(`query {
    repository(owner: "${OWNER}", name: "${EPIC_REPO}") {
      issues(first: 100, labels: ["epic"], states: [OPEN, CLOSED]) {
        nodes { number title state subIssuesSummary { total completed } }
      }
    }
  }`);
  return data.repository.issues.nodes
    .map((n) => ({
      number: n.number,
      title: n.title.replace(/^\[EPIC\]\s*/i, ''),
      state: n.state === 'OPEN' ? 'open' : 'closed',
      total: n.subIssuesSummary.total,
      completed: n.subIssuesSummary.completed,
    }))
    .sort((a, b) => a.number - b.number);
}

const [repoData, epics] = await Promise.all([
  Promise.all(REPOS.map(fetchRepo)),
  fetchEpics(),
]);

const allIssues = repoData.flatMap((r) => r.issues);
const allPrs = repoData.flatMap((r) => r.prs);

const created = new Map();
const closed = new Map();
const merged = new Map();
const bump = (map, iso) => {
  const k = weekStart(new Date(iso));
  map.set(k, (map.get(k) ?? 0) + 1);
};
for (const i of allIssues) {
  bump(created, i.createdAt);
  if (i.closedAt) bump(closed, i.closedAt);
}
for (const p of allPrs) bump(merged, p.mergedAt);

// Continuous weekly axis from the first created issue through the current week.
const firstWeek = [...created.keys()].sort()[0];
const lastWeek = weekStart(new Date());
const weeks = [];
for (let t = Date.parse(firstWeek); t <= Date.parse(lastWeek); t += 7 * DAY_MS) {
  weeks.push(new Date(t).toISOString().slice(0, 10));
}

let cumCreated = 0;
let cumClosed = 0;
const series = weeks.map((week) => {
  const c = created.get(week) ?? 0;
  const x = closed.get(week) ?? 0;
  cumCreated += c;
  cumClosed += x;
  return {
    week,
    created: c,
    closed: x,
    prsMerged: merged.get(week) ?? 0,
    cumCreated,
    cumClosed,
    open: cumCreated - cumClosed,
  };
});

const daysToClose = (issues) =>
  issues
    .filter((i) => i.closedAt)
    .map((i) => (Date.parse(i.closedAt) - Date.parse(i.createdAt)) / DAY_MS);

const snapshot = {
  generatedAt: new Date().toISOString(),
  owner: OWNER,
  repos: repoData.map((r) => ({
    name: r.repo,
    issues: r.issues.length,
    closedIssues: r.issues.filter((i) => i.closedAt).length,
    prsMerged: r.prs.length,
    medianDaysToClose: round1(median(daysToClose(r.issues))),
  })),
  totals: {
    issues: allIssues.length,
    closedIssues: allIssues.filter((i) => i.closedAt).length,
    openIssues: allIssues.filter((i) => !i.closedAt).length,
    prsMerged: allPrs.length,
    medianDaysToClose: round1(median(daysToClose(allIssues))),
  },
  weekly: series,
  epics,
};

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, `${JSON.stringify(snapshot, null, 2)}\n`);
console.log(
  `Wrote ${OUT}: ${snapshot.totals.issues} issues, ${snapshot.totals.prsMerged} merged PRs, ` +
    `${epics.length} epics, ${weeks.length} weeks.`,
);
